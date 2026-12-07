-- Menga Learn · area docente
-- Le tabelle e le funzioni hanno il prefisso ml_ perché vivono nello stesso progetto Supabase di Menga Dress:
-- lo script crea solo oggetti ml_* e non tocca nient'altro.
-- Da eseguire una volta in Supabase → SQL Editor → New query → Run.
-- Poi, in una query separata, aggiungi la tua email Google come docente:
--   insert into public.ml_docenti (email) values ('la-tua-email@gmail.com');

-- Docenti (amministratori): riconosciuti dall'email dell'account Google.
create table if not exists public.ml_docenti (
  email text primary key
);
alter table public.ml_docenti enable row level security;
-- nessuna policy: la tabella non è leggibile dall'app, solo dalle funzioni qui sotto

create or replace function public.ml_is_docente()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.ml_docenti
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
grant execute on function public.ml_is_docente() to anon, authenticated;

-- Esami assegnati: creati dal docente, uno per link.
create table if not exists public.ml_esami (
  id text primary key,
  cert_id text not null,
  domande text[] not null,
  minuti integer not null default 0,
  alunno text,
  mostra_punteggio boolean not null default false,
  link text not null,
  creato_il timestamptz not null default now()
);
alter table public.ml_esami enable row level security;
drop policy if exists "docente gestisce esami" on public.ml_esami;
create policy "docente gestisce esami" on public.ml_esami
  for all to authenticated using (public.ml_is_docente()) with check (public.ml_is_docente());

-- Risultati consegnati dagli alunni (senza login): uno per esame.
create table if not exists public.ml_risultati (
  id uuid primary key default gen_random_uuid(),
  esame_id text not null unique references public.ml_esami (id) on delete cascade,
  alunno text not null check (char_length(alunno) between 1 and 120),
  risposte jsonb not null check (pg_column_size(risposte) < 65536),
  iniziato_il timestamptz not null,
  consegnato_il timestamptz not null default now(),
  durata_secondi integer not null check (durata_secondi >= 0),
  tempo_scaduto boolean not null default false,
  voto text,
  note text,
  valutato_il timestamptz
);
alter table public.ml_risultati enable row level security;

-- L'alunno può solo inserire il risultato di un esame esistente non ancora consegnato.
create or replace function public.ml_esame_aperto(eid text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.ml_esami where id = eid)
     and not exists (select 1 from public.ml_risultati where esame_id = eid);
$$;
grant execute on function public.ml_esame_aperto(text) to anon, authenticated;

drop policy if exists "alunno consegna" on public.ml_risultati;
create policy "alunno consegna" on public.ml_risultati
  for insert to anon, authenticated with check (public.ml_esame_aperto(esame_id) and voto is null and note is null);

drop policy if exists "docente legge e valuta" on public.ml_risultati;
create policy "docente legge e valuta" on public.ml_risultati
  for all to authenticated using (public.ml_is_docente()) with check (public.ml_is_docente());

-- permessi espliciti (servono nei progetti in cui le nuove tabelle non sono esposte in automatico);
-- cosa si può fare davvero lo decidono comunque le regole RLS qui sopra
grant select, insert, update, delete on public.ml_esami to authenticated;
grant select, insert, update, delete on public.ml_risultati to authenticated;
grant insert on public.ml_risultati to anon;

-- l'alunno non può rileggere le tabelle
revoke select, update, delete on public.ml_risultati from anon;
revoke all on public.ml_esami from anon;
