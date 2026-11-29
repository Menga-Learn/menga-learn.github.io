-- Menga Learn · area docente
-- Da eseguire una volta in Supabase → SQL Editor → New query → Run.
-- Poi, in una query separata, aggiungi la tua email Google come docente:
--   insert into public.docenti (email) values ('la-tua-email@gmail.com');

-- Docenti (amministratori): riconosciuti dall'email dell'account Google.
create table if not exists public.docenti (
  email text primary key
);
alter table public.docenti enable row level security;
-- nessuna policy: la tabella non è leggibile dall'app, solo dalle funzioni qui sotto

create or replace function public.is_docente()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.docenti
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
grant execute on function public.is_docente() to anon, authenticated;

-- Esami assegnati: creati dal docente, uno per link.
create table if not exists public.esami (
  id text primary key,
  cert_id text not null,
  domande text[] not null,
  minuti integer not null default 0,
  alunno text,
  mostra_punteggio boolean not null default false,
  link text not null,
  creato_il timestamptz not null default now()
);
alter table public.esami enable row level security;
drop policy if exists "docente gestisce esami" on public.esami;
create policy "docente gestisce esami" on public.esami
  for all to authenticated using (public.is_docente()) with check (public.is_docente());

-- Risultati consegnati dagli alunni (senza login): uno per esame.
create table if not exists public.risultati (
  id uuid primary key default gen_random_uuid(),
  esame_id text not null unique references public.esami (id) on delete cascade,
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
alter table public.risultati enable row level security;

-- L'alunno può solo inserire il risultato di un esame esistente non ancora consegnato.
create or replace function public.esame_aperto(eid text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.esami where id = eid)
     and not exists (select 1 from public.risultati where esame_id = eid);
$$;
grant execute on function public.esame_aperto(text) to anon, authenticated;

drop policy if exists "alunno consegna" on public.risultati;
create policy "alunno consegna" on public.risultati
  for insert to anon, authenticated with check (public.esame_aperto(esame_id) and voto is null and note is null);

drop policy if exists "docente legge e valuta" on public.risultati;
create policy "docente legge e valuta" on public.risultati
  for all to authenticated using (public.is_docente()) with check (public.is_docente());

-- l'alunno non può rileggere le tabelle
revoke select, update, delete on public.risultati from anon;
revoke all on public.esami from anon;
