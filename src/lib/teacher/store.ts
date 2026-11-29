import { useSyncExternalStore } from 'react';
import { LOCKED_KEY, PUBLIC_KEY } from './config';
import { sameKey, unlockPrivateKey } from './crypto';
import { createAssignedExam, examLink, type AssignedExam, type StudentSubmission } from './exam';
import type { Certification } from '../../types';

/**
 * Dati della sezione docente, salvati solo nel browser del docente.
 * La chiave privata sbloccata resta su questo dispositivo finché il docente non esce.
 */

export interface IssuedExam {
  exam: AssignedExam;
  link: string;
}

export interface ReceivedResult {
  /** id esame + data di consegna */
  key: string;
  receivedAt: string;
  submission: StudentSubmission;
  /** valutazione del docente */
  grade?: string;
  note?: string;
  evaluatedAt?: string;
}

export interface TeacherState {
  version: 1;
  privateKey?: JsonWebKey;
  issued: IssuedExam[];
  results: ReceivedResult[];
  /** recapiti del docente inseriti nei nuovi link (restano solo su questo dispositivo) */
  contact?: { email?: string; whatsapp?: string };
}

const KEY = 'menga-learn:docente:v1';
const EMPTY: TeacherState = { version: 1, issued: [], results: [] };

function load(): TeacherState {
  try {
    const raw = globalThis.localStorage?.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as TeacherState;
    if (parsed?.version === 1 && Array.isArray(parsed.issued) && Array.isArray(parsed.results)) {
      // una chiave che non corrisponde più alla configurazione (chiavi rigenerate) non vale
      if (parsed.privateKey && !sameKey(parsed.privateKey, PUBLIC_KEY)) delete parsed.privateKey;
      return parsed;
    }
  } catch {
    /* storage non disponibile o dati corrotti */
  }
  return EMPTY;
}

let state: TeacherState = load();
const listeners = new Set<() => void>();

function save(next: TeacherState) {
  state = next;
  try {
    globalThis.localStorage?.setItem(KEY, JSON.stringify(next));
  } catch {
    /* resta in memoria */
  }
  listeners.forEach((l) => l());
}

export const submissionKey = (s: StudentSubmission) => `${s.exam.id}:${s.submittedAt}`;

export const teacher = {
  get: () => state,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  isAdmin: () => !!state.privateKey,
  async login(password: string) {
    const privateKey = await unlockPrivateKey(LOCKED_KEY, password);
    save({ ...state, privateKey });
  },
  logout() {
    save({ ...state, privateKey: undefined });
  },
  setContact(contact: { email?: string; whatsapp?: string }) {
    save({ ...state, contact });
  },
  addIssued(item: IssuedExam) {
    save({ ...state, issued: [item, ...state.issued.filter((x) => x.exam.id !== item.exam.id)] });
  },
  removeIssued(id: string) {
    save({ ...state, issued: state.issued.filter((x) => x.exam.id !== id) });
  },
  /** Salva un risultato ricevuto (senza duplicati). Restituisce la sua chiave. */
  addResult(submission: StudentSubmission, now = new Date()): string {
    const key = submissionKey(submission);
    if (!state.results.some((r) => r.key === key)) {
      save({ ...state, results: [{ key, receivedAt: now.toISOString(), submission }, ...state.results] });
    }
    return key;
  },
  evaluateResult(key: string, grade: string, note: string, now = new Date()) {
    save({
      ...state,
      results: state.results.map((r) => (r.key === key ? { ...r, grade, note, evaluatedAt: now.toISOString() } : r)),
    });
  },
  removeResult(key: string) {
    save({ ...state, results: state.results.filter((r) => r.key !== key) });
  },
};

export function useTeacher(): TeacherState {
  return useSyncExternalStore(teacher.subscribe, teacher.get, teacher.get);
}

export function useIsAdmin(): boolean {
  return !!useTeacher().privateKey;
}

/** Crea un esame per un alunno, ne prepara il link e lo registra tra quelli inviati. */
export async function issueExam(
  cert: Certification,
  opts: { count?: number; minutes?: number; student?: string; showScore?: boolean } = {},
): Promise<IssuedExam> {
  const exam = createAssignedExam(cert, { ...opts, ...state.contact });
  const item = { exam, link: await examLink(exam) };
  teacher.addIssued(item);
  return item;
}

export function examInviteText(cert: Certification, exam: AssignedExam): string {
  const who = exam.n ? `Ciao ${exam.n}, ` : 'Ciao, ';
  const time = exam.m > 0 ? ` e hai ${exam.m} minuti` : '';
  return `${who}ecco il tuo esame ${cert.code} (${cert.title}) su Menga Learn: sono ${exam.q.length} domande${time}. Alla fine invia il risultato con il pulsante che trovi nella pagina.`;
}
