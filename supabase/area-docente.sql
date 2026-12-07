-- Menga Learn · accesso con Google, progressi degli utenti e area docente
-- Le tabelle e le funzioni hanno il prefisso ml_ perché vivono nello stesso progetto Supabase di Menga Dress:
-- lo script crea solo oggetti ml_* e non tocca nient'altro.
-- Si può rieseguire tutto: aggiorna anche un database creato con la versione precedente.
--
-- Da eseguire in Supabase → SQL Editor → New query → Run.
-- Poi, in una query separata, abilita i docenti:
--   tutti i corsi:     insert into public.ml_docenti (email, cert_id) values ('email@gmail.com', '*');
--   un solo corso:     insert into public.ml_docenti (email, cert_id) values ('email@gmail.com', 'pl-300');

-- Docenti: riconosciuti dall'email dell'account Google, per corso (cert_id) oppure '*' per tutti.
create table if not exists public.ml_docenti (
  email text not null,
  cert_id text not null default '*',
  primary key (email, cert_id)
);
-- aggiornamento dalla versione precedente (un'email = docente di tutto)
alter table public.ml_docenti add column if not exists cert_id text not null default '*';
do $$
begin
  if (select count(*) from information_schema.key_column_usage
      where table_schema = 'public' and table_name = 'ml_docenti' and constraint_name = 'ml_docenti_pkey') = 1 then
    alter table public.ml_docenti drop constraint ml_docenti_pkey;
    alter table public.ml_docenti add constraint ml_docenti_pkey primary key (email, cert_id);
  end if;
end $$;
alter table public.ml_docenti enable row level security;
-- nessuna policy: la tabella non è leggibile dall'app, solo dalle funzioni qui sotto

-- corsi in cui l'utente entrato è docente ('*' = tutti)
create or replace function public.ml_corsi_docente()
returns text[]
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(array_agg(distinct cert_id), '{}')
  from public.ml_docenti
  where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''));
$$;
grant execute on function public.ml_corsi_docente() to anon, authenticated;

create or replace function public.ml_is_docente_di(cid text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.ml_docenti
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      and cert_id in ('*', cid)
  );
$$;
grant execute on function public.ml_is_docente_di(text) to anon, authenticated;

-- docente di almeno un corso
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
  for all to authenticated using (public.ml_is_docente_di(cert_id)) with check (public.ml_is_docente_di(cert_id));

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

-- il docente vede solo i risultati degli esami dei propri corsi
create or replace function public.ml_docente_di_esame(eid text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.ml_esami e where e.id = eid and public.ml_is_docente_di(e.cert_id));
$$;
grant execute on function public.ml_docente_di_esame(text) to anon, authenticated;

drop policy if exists "alunno consegna" on public.ml_risultati;
create policy "alunno consegna" on public.ml_risultati
  for insert to anon, authenticated with check (public.ml_esame_aperto(esame_id) and voto is null and note is null);

drop policy if exists "docente legge e valuta" on public.ml_risultati;
create policy "docente legge e valuta" on public.ml_risultati
  for all to authenticated using (public.ml_docente_di_esame(esame_id)) with check (public.ml_docente_di_esame(esame_id));

-- permessi espliciti (servono nei progetti in cui le nuove tabelle non sono esposte in automatico);
-- cosa si può fare davvero lo decidono comunque le regole RLS qui sopra
grant select, insert, update, delete on public.ml_esami to authenticated;
grant select, insert, update, delete on public.ml_risultati to authenticated;
grant insert on public.ml_risultati to anon;

-- l'alunno non può rileggere le tabelle
revoke select, update, delete on public.ml_risultati from anon;
revoke all on public.ml_esami from anon;

-- Progressi di studio: una riga per utente Google, leggibile e modificabile solo da lui.
create table if not exists public.ml_progressi (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  dati jsonb not null check (pg_column_size(dati) < 1048576),
  aggiornato_il timestamptz not null default now()
);
alter table public.ml_progressi enable row level security;
drop policy if exists "utente gestisce i propri progressi" on public.ml_progressi;
create policy "utente gestisce i propri progressi" on public.ml_progressi
  for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
grant select, insert, update, delete on public.ml_progressi to authenticated;
revoke all on public.ml_progressi from anon;
