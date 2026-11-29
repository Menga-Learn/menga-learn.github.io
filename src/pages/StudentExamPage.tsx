import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { Certification, Question } from '../types';
import { domainTitle, getCert } from '../lib/catalog';
import { formatDuration, scoreQuiz, withShuffledOptions } from '../lib/quiz';
import { examQuestions, parseAssignedExam, resultLink, type AssignedExam, type StudentSubmission } from '../lib/teacher/exam';
import { sealForTeacher } from '../lib/teacher/crypto';
import { PUBLIC_KEY } from '../lib/teacher/config';
import { QuestionCard } from '../components/QuestionCard';
import { ProgressBar } from '../components/ProgressBar';
import { EmptyState } from '../components/Layout';
import { ShareLinks } from '../components/ShareLinks';
import { accentProps } from '../lib/theme';

/** Stato dell'esame salvato nel browser dell'alunno: sopravvive a un ricaricamento della pagina. */
interface Attempt {
  name: string;
  startedAt: string;
  answers: Record<string, string[]>;
  flagged: Record<string, boolean>;
  /** presente dopo la consegna */
  sealed?: string;
  submittedAt?: string;
  timeUp?: boolean;
}

const storageKey = (id: string) => `menga-learn:esame:${id}`;

function loadAttempt(id: string): Attempt | null {
  try {
    const raw = localStorage.getItem(storageKey(id));
    return raw ? (JSON.parse(raw) as Attempt) : null;
  } catch {
    return null;
  }
}

function saveAttempt(id: string, a: Attempt) {
  try {
    localStorage.setItem(storageKey(id), JSON.stringify(a));
  } catch {
    /* resta in memoria */
  }
}

export function StudentExamPage() {
  const { code = '' } = useParams();
  const [exam, setExam] = useState<AssignedExam | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    parseAssignedExam(code).then(setExam, (e: Error) => setError(e.message));
  }, [code]);

  if (error) {
    return (
      <EmptyState title="Link non valido">
        <p>{error}</p>
      </EmptyState>
    );
  }
  if (!exam) return <p className="muted">Caricamento dell'esame…</p>;
  const cert = getCert(exam.c);
  if (!cert) {
    return (
      <EmptyState title="Esame non disponibile">
        <p>La certificazione di questo esame non è più presente in Menga Learn. Avvisa il docente.</p>
      </EmptyState>
    );
  }
  return <StudentExam key={exam.id} cert={cert} exam={exam} />;
}

function StudentExam({ cert, exam }: { cert: Certification; exam: AssignedExam }) {
  const [attempt, setAttemptState] = useState<Attempt | null>(() => loadAttempt(exam.id));
  const [name, setName] = useState(exam.n ?? '');
  // le opzioni vengono mescolate una volta sola per sessione
  const [questions] = useState<Question[]>(() => examQuestions(cert, exam).map((q) => withShuffledOptions(q)));

  const setAttempt = useCallback(
    (fn: (a: Attempt) => Attempt) =>
      setAttemptState((cur) => {
        if (!cur) return cur;
        const next = fn(cur);
        saveAttempt(exam.id, next);
        return next;
      }),
    [exam.id],
  );

  if (questions.length === 0) {
    return (
      <EmptyState title="Esame non disponibile">
        <p>Le domande di questo esame non sono più presenti. Chiedi al docente un nuovo link.</p>
      </EmptyState>
    );
  }

  if (!attempt) {
    const start = () => {
      const a: Attempt = { name: name.trim(), startedAt: new Date().toISOString(), answers: {}, flagged: {} };
      saveAttempt(exam.id, a);
      setAttemptState(a);
      window.scrollTo(0, 0);
    };
    return (
      <div className="student-intro" {...accentProps(cert)}>
        <section className="card">
          <div className="cert-code">{cert.code}</div>
          <h1 className="h2">Esame assegnato dal docente</h1>
          <p className="lead">{cert.title}</p>
          <dl className="facts">
            <div>
              <dt>Domande</dt>
              <dd>{questions.length}</dd>
            </div>
            <div>
              <dt>Tempo</dt>
              <dd>{exam.m > 0 ? `${exam.m} minuti` : 'senza limite'}</dd>
            </div>
          </dl>
          <ul className="small muted">
            <li>Puoi spostarti tra le domande e segnarle da rivedere prima di consegnare.</li>
            {exam.m > 0 && <li>Allo scadere del tempo l'esame viene consegnato automaticamente.</li>}
            <li>Alla consegna riceverai un link da inviare al docente: contiene le tue risposte, cifrate.</li>
          </ul>
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim()) start();
            }}
          >
            <label className="field">
              <span>Il tuo nome e cognome</span>
              <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
            </label>
            <div>
              <button className="btn primary" type="submit" disabled={!name.trim()}>
                Inizia l'esame
              </button>
            </div>
          </form>
        </section>
      </div>
    );
  }

  if (attempt.sealed) return <Submitted cert={cert} exam={exam} attempt={attempt} questions={questions} />;
  return <ExamRunner cert={cert} exam={exam} attempt={attempt} questions={questions} setAttempt={setAttempt} />;
}

function ExamRunner({
  cert,
  exam,
  attempt,
  questions,
  setAttempt,
}: {
  cert: Certification;
  exam: AssignedExam;
  attempt: Attempt;
  questions: Question[];
  setAttempt: (fn: (a: Attempt) => Attempt) => void;
}) {
  const [index, setIndex] = useState(0);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const started = new Date(attempt.startedAt).getTime();
  const limit = exam.m * 60;
  const [elapsed, setElapsed] = useState(() => Math.floor((Date.now() - started) / 1000));
  const finishing = useRef(false);

  const finish = useCallback(
    async (timeUp: boolean) => {
      if (finishing.current) return;
      finishing.current = true;
      setSending(true);
      const submittedAt = new Date().toISOString();
      const submission: StudentSubmission = {
        v: 1,
        exam,
        name: attempt.name,
        answers: attempt.answers,
        startedAt: attempt.startedAt,
        submittedAt,
        durationSeconds: Math.round((Date.parse(submittedAt) - started) / 1000),
        timeUp,
      };
      try {
        const sealed = await sealForTeacher(submission, PUBLIC_KEY);
        setAttempt((a) => ({ ...a, sealed, submittedAt, timeUp }));
        window.scrollTo(0, 0);
      } catch {
        finishing.current = false;
        setError('Non è stato possibile preparare il risultato. Aggiorna il browser e riprova: le risposte sono salvate.');
      } finally {
        setSending(false);
      }
    },
    [attempt, exam, setAttempt, started],
  );

  useEffect(() => {
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 1000);
    return () => clearInterval(t);
  }, [started]);

  useEffect(() => {
    if (limit > 0 && elapsed >= limit) finish(true);
  }, [elapsed, finish, limit]);

  const q = questions[index];
  const selected = attempt.answers[q.id] ?? [];
  const answeredCount = questions.filter((x) => (attempt.answers[x.id] ?? []).length > 0).length;
  const last = index === questions.length - 1;

  return (
    <div className="session" {...accentProps(cert)}>
      <div className="session-bar">
        <div>
          <h1 className="h2">
            {cert.code} · esame di {attempt.name}
          </h1>
          <span className="small muted">
            {answeredCount} di {questions.length} risposte date
          </span>
        </div>
        <div className={`timer ${limit > 0 && limit - elapsed < 300 ? 'warn' : ''}`} aria-live="off" title={limit > 0 ? 'Tempo rimanente' : 'Tempo trascorso'}>
          ⏱ {formatDuration(limit > 0 ? limit - elapsed : elapsed)}
        </div>
      </div>
      <ProgressBar value={answeredCount} max={questions.length} />

      <div className="session-grid">
        <div className="card">
          <QuestionCard
            question={q}
            number={index + 1}
            total={questions.length}
            domainLabel={domainTitle(cert, q.domainId)}
            selected={selected}
            onChange={(sel) => setAttempt((a) => ({ ...a, answers: { ...a.answers, [q.id]: sel } }))}
            revealed={false}
          />
          <div className="row between wrap actions">
            <div className="row">
              <button className="btn ghost" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
                ← Precedente
              </button>
              <button
                className={`btn ghost ${attempt.flagged[q.id] ? 'flagged' : ''}`}
                aria-pressed={!!attempt.flagged[q.id]}
                onClick={() => setAttempt((a) => ({ ...a, flagged: { ...a.flagged, [q.id]: !a.flagged[q.id] } }))}
              >
                {attempt.flagged[q.id] ? '⚑ Da rivedere' : '⚐ Segna da rivedere'}
              </button>
            </div>
            {!last && (
              <button className="btn primary" onClick={() => setIndex((i) => i + 1)}>
                Avanti →
              </button>
            )}
          </div>
        </div>

        <aside className="card navigator">
          <h2 className="h3">Domande</h2>
          <div className="nav-grid">
            {questions.map((x, i) => (
              <button
                key={x.id}
                className={`nav-cell ${i === index ? 'current' : ''} ${(attempt.answers[x.id] ?? []).length ? 'answered' : ''} ${attempt.flagged[x.id] ? 'flagged' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Domanda ${i + 1}${attempt.flagged[x.id] ? ', da rivedere' : ''}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <p className="small muted legend">
            <span className="dot answered" /> risposta data <span className="dot flagged" /> da rivedere
          </p>
          {error && <p className="small error-text">{error}</p>}
          {confirmEnd ? (
            <div className="confirm">
              <p className="small">
                {answeredCount < questions.length ? `Hai ancora ${questions.length - answeredCount} domande senza risposta. ` : ''}
                Dopo la consegna non potrai più modificare le risposte. Vuoi consegnare?
              </p>
              <div className="row">
                <button className="btn primary" disabled={sending} onClick={() => finish(false)}>
                  {sending ? 'Consegna…' : 'Consegna'}
                </button>
                <button className="btn ghost" onClick={() => setConfirmEnd(false)}>
                  Continua
                </button>
              </div>
            </div>
          ) : (
            <button className="btn primary full" onClick={() => setConfirmEnd(true)}>
              Consegna l'esame
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}

function Submitted({ cert, exam, attempt, questions }: { cert: Certification; exam: AssignedExam; attempt: Attempt; questions: Question[] }) {
  const link = resultLink(attempt.sealed!);
  const score = exam.s ? scoreQuiz(questions, attempt.answers, cert.exam.maxScore, cert.exam.passingScore) : null;
  const answered = questions.filter((x) => (attempt.answers[x.id] ?? []).length > 0).length;
  return (
    <div className="student-done" {...accentProps(cert)}>
      <section className="card result-head">
        <div>
          <h1 className="h2">Esame consegnato</h1>
          <p className="lead">
            {attempt.timeUp ? 'Il tempo è scaduto e l’esame è stato consegnato automaticamente. ' : ''}
            Hai risposto a {answered} domande su {questions.length}.
          </p>
          {score && (
            <p>
              Risposte corrette: <strong>{score.correct}</strong> su {score.total} · punteggio indicativo {score.scaled}/
              {cert.exam.maxScore}.
            </p>
          )}
        </div>
      </section>
      <section className="card">
        <h2 className="h3">Ultimo passo: invia il risultato al docente</h2>
        <p>
          Il risultato non viene inviato da solo. Usa uno dei pulsanti qui sotto per mandare il link al docente: è cifrato
          e solo il docente può aprirlo e leggerlo.
        </p>
        <ShareLinks
          url={link}
          title={`Risultato esame ${cert.code} · ${attempt.name}`}
          message={`Ciao, ecco il risultato del mio esame ${cert.code} (${cert.title}).`}
          email={exam.r}
          whatsapp={exam.w}
          showField={false}
        />
        <p className="small muted">Se chiudi la pagina puoi riaprire il link dell'esame per inviare di nuovo il risultato.</p>
      </section>
    </div>
  );
}
