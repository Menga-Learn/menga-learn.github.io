import type { Certification, Question } from '../../types';
import { pickExamQuestions, scoreQuiz, type QuizResult } from '../quiz';
import { packJson, unpackJson } from './crypto';

/**
 * Esame assegnato a un alunno. Viaggia nel link (`#/esame/<codice>`): contiene solo
 * gli id delle domande, i testi restano nell'app.
 */
export interface AssignedExam {
  v: 1;
  /** id univoco del link */
  id: string;
  /** id della certificazione */
  c: string;
  /** id delle domande, nell'ordine di presentazione */
  q: string[];
  /** durata in minuti (0 = senza limite) */
  m: number;
  /** nome dell'alunno (facoltativo) */
  n?: string;
  /** mostra il punteggio all'alunno alla consegna */
  s?: boolean;
  /** data di creazione (ISO) */
  t: string;
  /** email del docente a cui inviare il risultato (facoltativa) */
  r?: string;
  /** numero WhatsApp del docente, solo cifre con prefisso internazionale (facoltativo) */
  w?: string;
}

/** Risultato consegnato dall'alunno, cifrato per il docente. */
export interface StudentSubmission {
  v: 1;
  exam: AssignedExam;
  /** nome dichiarato dall'alunno */
  name: string;
  /** risposte: id domanda → id opzioni scelte */
  answers: Record<string, string[]>;
  startedAt: string;
  submittedAt: string;
  durationSeconds: number;
  /** consegna automatica allo scadere del tempo */
  timeUp: boolean;
}

export function randomId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return [...bytes].map((b) => b.toString(36).padStart(2, '0')).join('').slice(0, 10);
}

export function createAssignedExam(
  cert: Certification,
  opts: {
    count?: number;
    minutes?: number;
    student?: string;
    showScore?: boolean;
    email?: string;
    whatsapp?: string;
    now?: Date;
    random?: () => number;
  } = {},
): AssignedExam {
  const count = Math.min(cert.questions.length, Math.max(1, opts.count ?? cert.exam.simulationQuestions));
  const questions = pickExamQuestions(cert, count, opts.random);
  const student = opts.student?.trim();
  const email = opts.email?.trim();
  const whatsapp = normalizePhone(opts.whatsapp ?? '');
  return {
    v: 1,
    id: randomId(),
    c: cert.id,
    q: questions.map((x) => x.id),
    m: Math.max(0, Math.round(opts.minutes ?? cert.exam.durationMinutes)),
    ...(student ? { n: student } : {}),
    ...(opts.showScore ? { s: true } : {}),
    t: (opts.now ?? new Date()).toISOString(),
    ...(email ? { r: email } : {}),
    ...(whatsapp ? { w: whatsapp } : {}),
  };
}

/** Link pubblico dell'esame, a partire dall'indirizzo della pagina corrente. */
export async function examLink(exam: AssignedExam, base = currentBase()): Promise<string> {
  return `${base}#/esame/${await packJson(exam)}`;
}

/** Link che apre il risultato nella sezione docente. */
export function resultLink(sealed: string, base = currentBase()): string {
  return `${base}#/docente/risultato/${sealed}`;
}

function currentBase(): string {
  const { origin, pathname } = globalThis.location;
  return origin + pathname;
}

export async function parseAssignedExam(code: string): Promise<AssignedExam> {
  let e: AssignedExam;
  try {
    e = await unpackJson<AssignedExam>(code);
  } catch {
    throw new Error('Il link dell\'esame non è valido o è incompleto. Chiedi al docente di inviartelo di nuovo.');
  }
  if (!e || e.v !== 1 || typeof e.c !== 'string' || !Array.isArray(e.q) || e.q.length === 0) {
    throw new Error('Il link dell\'esame non è valido.');
  }
  return e;
}

/** Domande dell'esame, nell'ordine del link. Quelle non più presenti nella banca vengono saltate. */
export function examQuestions(cert: Certification, exam: AssignedExam): Question[] {
  const byId = new Map(cert.questions.map((q) => [q.id, q]));
  return exam.q.map((id) => byId.get(id)).filter((q): q is Question => !!q);
}

/** Estrae il codice cifrato da un link incollato (o restituisce il testo così com'è). */
export function extractResultCode(text: string): string {
  const t = text.trim();
  const m = t.match(/risultato\/([A-Za-z0-9_-]+)/);
  return m ? m[1] : t.replace(/\s+/g, '');
}

export interface Evaluation {
  result: QuizResult;
  questions: Question[];
  /** domande del link non più presenti nella banca domande */
  missing: number;
}

export function evaluate(cert: Certification, sub: StudentSubmission): Evaluation {
  const questions = examQuestions(cert, sub.exam);
  const scored = scoreQuiz(questions, sub.answers, cert.exam.maxScore, cert.exam.passingScore);
  const order = cert.domains.map((d) => d.id);
  return {
    result: { ...scored, byDomain: [...scored.byDomain].sort((a, b) => order.indexOf(a.domainId) - order.indexOf(b.domainId)) },
    questions,
    missing: sub.exam.q.length - questions.length,
  };
}

/** "+39 333 123 4567" → "393331234567" (formato richiesto da wa.me). */
export function normalizePhone(text: string): string {
  const digits = text.replace(/[^\d+]/g, '').replace(/^00/, '+');
  return digits.replace(/\D/g, '');
}

const dateFmt = new Intl.DateTimeFormat('it-IT', { dateStyle: 'medium', timeStyle: 'short' });
export const formatDate = (iso: string) => dateFmt.format(new Date(iso));
