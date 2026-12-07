import type { Certification, Question } from '../../types';
import { pickExamQuestions, scoreQuiz, type QuizResult } from '../quiz';
import { packJson, unpackJson } from './codec';

/**
 * Esame assegnato a un alunno. Viaggia nel link (`#/esame/<codice>`): contiene solo
 * gli id delle domande, i testi restano nell'app. Lo stesso esame è registrato su Supabase
 * (tabella `ml_esami`) perché l'alunno possa consegnare il risultato.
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
}

/** Risultato consegnato dall'alunno. */
export interface StudentSubmission {
  examId: string;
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
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  return [...bytes].map((b) => (b % 36).toString(36)).join('');
}

export function createAssignedExam(
  cert: Certification,
  opts: { count?: number; minutes?: number; student?: string; showScore?: boolean; now?: Date; random?: () => number } = {},
): AssignedExam {
  const count = Math.min(cert.questions.length, Math.max(1, opts.count ?? cert.exam.simulationQuestions));
  const questions = pickExamQuestions(cert, count, opts.random);
  const student = opts.student?.trim();
  return {
    v: 1,
    id: randomId(),
    c: cert.id,
    q: questions.map((x) => x.id),
    m: Math.max(0, Math.round(opts.minutes ?? cert.exam.durationMinutes)),
    ...(student ? { n: student } : {}),
    ...(opts.showScore ? { s: true } : {}),
    t: (opts.now ?? new Date()).toISOString(),
  };
}

/** Indirizzo dell'app (senza hash), es. https://menga-learn.github.io/ */
export function appBase(): string {
  const { origin, pathname } = globalThis.location;
  return origin + pathname;
}

/** Link pubblico dell'esame. */
export async function examLink(exam: AssignedExam, base = appBase()): Promise<string> {
  return `${base}#/esame/${await packJson(exam)}`;
}

export async function parseAssignedExam(code: string): Promise<AssignedExam> {
  let e: AssignedExam;
  try {
    e = await unpackJson<AssignedExam>(code);
  } catch {
    throw new Error("Il link dell'esame non è valido o è incompleto. Chiedi al docente di inviartelo di nuovo.");
  }
  if (!e || e.v !== 1 || typeof e.id !== 'string' || typeof e.c !== 'string' || !Array.isArray(e.q) || e.q.length === 0) {
    throw new Error("Il link dell'esame non è valido.");
  }
  return e;
}

/** Domande dell'esame, nell'ordine indicato. Quelle non più presenti nella banca vengono saltate. */
export function examQuestions(cert: Certification, questionIds: readonly string[]): Question[] {
  const byId = new Map(cert.questions.map((q) => [q.id, q]));
  return questionIds.map((id) => byId.get(id)).filter((q): q is Question => !!q);
}

export interface Evaluation {
  result: QuizResult;
  questions: Question[];
  /** domande dell'esame non più presenti nella banca domande */
  missing: number;
}

export function evaluate(cert: Certification, questionIds: readonly string[], answers: Record<string, string[]>): Evaluation {
  const questions = examQuestions(cert, questionIds);
  const scored = scoreQuiz(questions, answers, cert.exam.maxScore, cert.exam.passingScore);
  const order = cert.domains.map((d) => d.id);
  return {
    result: { ...scored, byDomain: [...scored.byDomain].sort((a, b) => order.indexOf(a.domainId) - order.indexOf(b.domainId)) },
    questions,
    missing: questionIds.length - questions.length,
  };
}

const dateFmt = new Intl.DateTimeFormat('it-IT', { dateStyle: 'medium', timeStyle: 'short' });
export const formatDate = (iso: string) => dateFmt.format(new Date(iso));

export function examInviteText(cert: Certification, exam: Pick<AssignedExam, 'n' | 'm' | 'q'>): string {
  const who = exam.n ? `Ciao ${exam.n}, ` : 'Ciao, ';
  const time = exam.m > 0 ? ` e hai ${exam.m} minuti` : '';
  return `${who}ecco il tuo esame ${cert.code} (${cert.title}) su Menga Learn: sono ${exam.q.length} domande${time}. Alla consegna il risultato mi arriva in automatico.`;
}
