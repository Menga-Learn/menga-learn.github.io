import { useSyncExternalStore } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Certification } from '../../types';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from './supabaseConfig';
import { startProgressSync, stopProgressSync } from '../progressSync';
import type { ProgressState } from '../progress';
import { appBase, createAssignedExam, examLink, type AssignedExam, type StudentSubmission } from './exam';

/**
 * Collegamento a Supabase: accesso con Google e area docente.
 * - Chiunque può entrare con Google (Supabase Auth): i progressi vengono salvati sul suo account (`ml_progressi`).
 * - È docente di un corso se la sua email è nella tabella `ml_docenti` con quel corso (o '*' per tutti).
 * - L'alunno non fa login: consegna il risultato con una semplice richiesta REST, permessa dalle regole RLS
 *   solo per un esame esistente e non ancora consegnato.
 * La libreria Supabase viene caricata solo quando serve (accesso), così l'app resta leggera per tutti.
 */

export const backendConfigured = () => !!SUPABASE_URL && !!SUPABASE_ANON_KEY;

/* ------------------------------ client ------------------------------- */

let clientPromise: Promise<SupabaseClient> | null = null;

export function getClient(): Promise<SupabaseClient> {
  clientPromise ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    }),
  );
  return clientPromise;
}

/* ------------------------------ accesso ------------------------------ */

export type AuthStatus =
  /** Supabase non ancora configurato */
  | 'off'
  | 'loading'
  /** nessun accesso */
  | 'guest'
  /** accesso con Google (alunno; docente se `courses` non è vuoto) */
  | 'user';

export interface AuthState {
  status: AuthStatus;
  email?: string;
  /** corsi in cui è docente: id delle certificazioni, '*' = tutti */
  courses?: string[];
  error?: string;
}

let auth: AuthState = { status: backendConfigured() ? 'loading' : 'off' };
const listeners = new Set<() => void>();
function setAuth(next: AuthState) {
  auth = next;
  listeners.forEach((l) => l());
}

const RETURN_KEY = 'menga-learn:dopo-login';
const hasStoredSession = () => {
  try {
    return Object.keys(localStorage).some((k) => k.startsWith('sb-') && k.endsWith('-auth-token'));
  } catch {
    return false;
  }
};

function progressRemote(client: SupabaseClient, userId: string) {
  return {
    async load() {
      const { data, error } = await client.from('ml_progressi').select('dati').eq('user_id', userId).maybeSingle();
      fail(error);
      return (data as { dati: unknown } | null)?.dati ?? null;
    },
    async save(state: ProgressState) {
      fail((await client.from('ml_progressi').upsert({ user_id: userId, dati: state, aggiornato_il: new Date().toISOString() })).error);
    },
  };
}

let syncedUser: string | null = null;

async function refreshRole(client: SupabaseClient) {
  const { data } = await client.auth.getSession();
  const user = data.session?.user;
  if (!user) {
    syncedUser = null;
    void stopProgressSync();
    return setAuth({ status: 'guest' });
  }
  if (syncedUser !== user.id) {
    syncedUser = user.id;
    void startProgressSync(progressRemote(client, user.id));
  }
  const { data: courses, error } = await client.rpc('ml_corsi_docente');
  setAuth({
    status: 'user',
    email: user.email,
    courses: Array.isArray(courses) ? (courses as string[]) : [],
    error: error ? 'Impossibile verificare il profilo docente. Riprova più tardi.' : undefined,
  });
}

/** Da chiamare all'avvio: riconosce l'utente già entrato e completa il ritorno dal login Google. */
export async function initAuth() {
  if (!backendConfigured()) return;
  const url = new URL(globalThis.location.href);
  const returning = url.searchParams.has('code') || url.searchParams.has('error_description');
  if (!returning && !hasStoredSession()) return setAuth({ status: 'guest' });
  try {
    const client = await getClient();
    if (returning) {
      // aspetta lo scambio del codice PKCE, poi ripulisce l'indirizzo
      await client.auth.getSession();
      const back = sessionStorage.getItem(RETURN_KEY) ?? '#/';
      sessionStorage.removeItem(RETURN_KEY);
      history.replaceState(null, '', appBase().split('?')[0] + back);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    }
    client.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        syncedUser = null;
        void stopProgressSync();
        setAuth({ status: 'guest' });
      }
      if (event === 'SIGNED_IN') void refreshRole(client);
    });
    await refreshRole(client);
  } catch {
    setAuth({ status: 'guest', error: 'Accesso non disponibile: controlla la connessione.' });
  }
}

export async function signInWithGoogle() {
  const client = await getClient();
  try {
    sessionStorage.setItem(RETURN_KEY, globalThis.location.hash || '#/');
  } catch {
    /* ignora */
  }
  const { error } = await client.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: appBase().split('?')[0] } });
  if (error) setAuth({ ...auth, error: 'Accesso con Google non riuscito.' });
}

export async function signOut() {
  const client = await getClient();
  await stopProgressSync(); // salva l'ultima modifica prima di uscire
  syncedUser = null;
  await client.auth.signOut();
  setAuth({ status: 'guest' });
}

export const authStore = {
  get: () => auth,
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

export function useAuth(): AuthState {
  return useSyncExternalStore(authStore.subscribe, authStore.get, authStore.get);
}

/** Docente di quel corso (o di almeno un corso, se non indicato). */
export function canTeach(a: AuthState, certId?: string): boolean {
  const c = a.status === 'user' ? (a.courses ?? []) : [];
  return certId ? c.includes('*') || c.includes(certId) : c.length > 0;
}

export const useIsTeacher = (certId?: string) => canTeach(useAuth(), certId);

/* ------------------------------- dati -------------------------------- */

export interface ExamRow {
  id: string;
  cert_id: string;
  domande: string[];
  minuti: number;
  alunno: string | null;
  mostra_punteggio: boolean;
  link: string;
  creato_il: string;
}

export interface ResultRow {
  id: string;
  esame_id: string;
  alunno: string;
  risposte: Record<string, string[]>;
  iniziato_il: string;
  consegnato_il: string;
  durata_secondi: number;
  tempo_scaduto: boolean;
  voto: string | null;
  note: string | null;
  valutato_il: string | null;
}

function fail(error: { message: string } | null): asserts error is null {
  if (error) throw new Error(error.message);
}

export interface IssuedExam {
  exam: AssignedExam;
  link: string;
}

/** Crea un esame per un alunno, lo registra su Supabase e ne restituisce il link. */
export async function issueExam(
  cert: Certification,
  opts: { count?: number; minutes?: number; student?: string; showScore?: boolean } = {},
): Promise<IssuedExam> {
  const exam = createAssignedExam(cert, opts);
  const link = await examLink(exam);
  const client = await getClient();
  const { error } = await client.from('ml_esami').insert({
    id: exam.id,
    cert_id: exam.c,
    domande: exam.q,
    minuti: exam.m,
    alunno: exam.n ?? null,
    mostra_punteggio: !!exam.s,
    link,
  });
  if (error) throw new Error('Non è stato possibile registrare l’esame. Controlla la connessione e riprova.');
  return { exam, link };
}

export async function listExams(): Promise<ExamRow[]> {
  const client = await getClient();
  const { data, error } = await client.from('ml_esami').select('*').order('creato_il', { ascending: false }).limit(200);
  fail(error);
  return data as ExamRow[];
}

export async function deleteExam(id: string) {
  const client = await getClient();
  fail((await client.from('ml_esami').delete().eq('id', id)).error);
}

export async function listResults(): Promise<ResultRow[]> {
  const client = await getClient();
  const { data, error } = await client.from('ml_risultati').select('*').order('consegnato_il', { ascending: false }).limit(200);
  fail(error);
  return data as ResultRow[];
}

export async function getResult(id: string): Promise<{ result: ResultRow; exam: ExamRow } | null> {
  const client = await getClient();
  const { data, error } = await client.from('ml_risultati').select('*').eq('id', id).maybeSingle();
  fail(error);
  if (!data) return null;
  const ex = await client.from('ml_esami').select('*').eq('id', (data as ResultRow).esame_id).maybeSingle();
  fail(ex.error);
  return ex.data ? { result: data as ResultRow, exam: ex.data as ExamRow } : null;
}

export async function saveEvaluation(id: string, voto: string, note: string) {
  const client = await getClient();
  fail(
    (await client.from('ml_risultati').update({ voto: voto || null, note: note || null, valutato_il: new Date().toISOString() }).eq('id', id))
      .error,
  );
}

export async function deleteResult(id: string) {
  const client = await getClient();
  fail((await client.from('ml_risultati').delete().eq('id', id)).error);
}

/* ------------------------ consegna dell'alunno ----------------------- */

export type SubmitOutcome = 'ok' | 'already' | 'rejected' | 'offline';

/** Consegna il risultato senza login (REST di Supabase, regole RLS). */
export async function submitResult(sub: StudentSubmission, fetchImpl: typeof fetch = fetch): Promise<SubmitOutcome> {
  if (!backendConfigured()) return 'rejected';
  try {
    const res = await fetchImpl(`${SUPABASE_URL}/rest/v1/ml_risultati`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        esame_id: sub.examId,
        alunno: sub.name.slice(0, 120),
        risposte: sub.answers,
        iniziato_il: sub.startedAt,
        consegnato_il: sub.submittedAt,
        durata_secondi: Math.max(0, sub.durationSeconds),
        tempo_scaduto: sub.timeUp,
      }),
    });
    if (res.ok) return 'ok';
    if (res.status === 409) return 'already';
    return 'rejected';
  } catch {
    return 'offline';
  }
}
