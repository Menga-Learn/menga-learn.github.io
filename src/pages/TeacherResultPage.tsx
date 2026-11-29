import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { domainTitle, getCert } from '../lib/catalog';
import { formatDuration, isCorrect } from '../lib/quiz';
import { evaluate, formatDate } from '../lib/teacher/exam';
import { deleteResult, getResult, saveEvaluation, type ExamRow, type ResultRow } from '../lib/teacher/backend';
import { Breadcrumbs, EmptyState } from '../components/Layout';
import { ProgressBar } from '../components/ProgressBar';
import { QuestionCard } from '../components/QuestionCard';
import { TeacherGate } from '../components/TeacherGate';
import { accentProps } from '../lib/theme';
import type { Certification } from '../types';

/** Revisione di un risultato ricevuto, con valutazione del docente. */
export function TeacherReviewPage() {
  return (
    <TeacherGate>
      <ReviewLoader />
    </TeacherGate>
  );
}

function ReviewLoader() {
  const { id = '' } = useParams();
  const [data, setData] = useState<{ result: ResultRow; exam: ExamRow } | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getResult(id).then(setData, () => setError('Impossibile caricare il risultato. Controlla la connessione e riprova.'));
  }, [id]);
  if (error) return <EmptyState title="Errore"><p>{error}</p></EmptyState>;
  if (data === undefined) return <p className="muted">Caricamento del risultato…</p>;
  if (data === null) {
    return (
      <EmptyState title="Risultato non trovato">
        <p>
          <Link to="/docente">Torna all'area docente</Link>
        </p>
      </EmptyState>
    );
  }
  return <ResultView result={data.result} exam={data.exam} />;
}

function ResultView({ result: r, exam }: { result: ResultRow; exam: ExamRow }) {
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const cert = getCert(exam.cert_id);
  const crumbs = <Breadcrumbs items={[{ label: 'Area docente', to: '/docente' }, { label: r.alunno }]} />;
  if (!cert) {
    return (
      <>
        {crumbs}
        <EmptyState title="Certificazione non più disponibile">
          <p>Il risultato riguarda «{exam.cert_id}», che non è più presente in Menga Learn.</p>
        </EmptyState>
      </>
    );
  }
  const { result, questions, missing } = evaluate(cert, exam.domande, r.risposte);
  const pct = Math.round((result.correct / Math.max(1, result.total)) * 100);
  const answered = questions.filter((q) => (r.risposte[q.id] ?? []).length > 0).length;

  return (
    <div className="teacher" {...accentProps(cert)}>
      {crumbs}
      <section className={`card result-head ${result.passed ? 'ok' : 'ko'}`}>
        <div>
          <div className="cert-code">{cert.code}</div>
          <h1 className="h2">{r.alunno}</h1>
          <p className="lead">
            {result.correct} risposte corrette su {result.total} ({pct}%) · {result.passed ? 'sopra' : 'sotto'} la soglia di{' '}
            {cert.exam.passingScore}/{cert.exam.maxScore}
          </p>
          <p className="small muted">
            Consegnato il {formatDate(r.consegnato_il)} in {formatDuration(r.durata_secondi)}
            {exam.minuti > 0 ? ` su ${exam.minuti} minuti` : ''}
            {r.tempo_scaduto ? ' (tempo scaduto, consegna automatica)' : ''} · {answered} risposte date su {questions.length}
            {exam.alunno && exam.alunno !== r.alunno ? ` · link creato per «${exam.alunno}»` : ''}
          </p>
          {missing > 0 && <p className="small muted">{missing} domande dell'esame non sono più nella banca domande e non sono conteggiate.</p>}
        </div>
        <div className="score">{result.scaled}</div>
      </section>

      <div className="teacher-review-grid">
        <section className="card">
          <h2 className="h3">Risultato per dominio</h2>
          <ul className="plain domain-scores">
            {result.byDomain.map((d) => {
              const dp = Math.round((d.correct / Math.max(1, d.total)) * 100);
              return (
                <li key={d.domainId}>
                  <div className="row between">
                    <span>{domainTitle(cert, d.domainId)}</span>
                    <span className="small">
                      {d.correct}/{d.total} · {dp}%
                    </span>
                  </div>
                  <ProgressBar value={d.correct} max={d.total} />
                </li>
              );
            })}
          </ul>
        </section>
        <Evaluation key={r.id} id={r.id} grade={r.voto ?? undefined} note={r.note ?? undefined} evaluatedAt={r.valutato_il ?? undefined} />
      </div>

      <Review cert={cert} questionIds={exam.domande} answers={r.risposte} />

      <div className="row wrap">
        <Link className="btn" to="/docente">
          Torna all'area docente
        </Link>
        {confirmDelete ? (
          <>
            <button
              className="btn danger"
              onClick={async () => {
                await deleteResult(r.id).catch(() => {});
                navigate('/docente');
              }}
            >
              Conferma eliminazione
            </button>
            <button className="btn ghost" onClick={() => setConfirmDelete(false)}>
              Annulla
            </button>
          </>
        ) : (
          <button className="btn ghost" onClick={() => setConfirmDelete(true)}>
            Elimina questo risultato
          </button>
        )}
      </div>
    </div>
  );
}

function Evaluation({ id, grade, note, evaluatedAt }: { id: string; grade?: string; note?: string; evaluatedAt?: string }) {
  const [g, setG] = useState(grade ?? '');
  const [n, setN] = useState(note ?? '');
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <section className="card">
      <h2 className="h3">La tua valutazione</h2>
      <form
        className="stack"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError(null);
          try {
            await saveEvaluation(id, g.trim(), n.trim());
            setSaved(true);
          } catch {
            setError('Salvataggio non riuscito. Riprova.');
          }
          setBusy(false);
        }}
      >
        <label className="field">
          <span>Voto</span>
          <input value={g} onChange={(e) => { setG(e.target.value); setSaved(false); }} placeholder="es. 8/10, Buono, Idoneo" />
        </label>
        <label className="field">
          <span>Note</span>
          <textarea rows={4} value={n} onChange={(e) => { setN(e.target.value); setSaved(false); }} placeholder="Punti di forza, argomenti da ripassare…" />
        </label>
        <div className="row wrap">
          <button className="btn primary" type="submit" disabled={busy || (!g.trim() && !n.trim())}>
            Salva valutazione
          </button>
          {saved && <span className="small">Salvata ✓</span>}
          {error && <span className="small error-text">{error}</span>}
          {!saved && evaluatedAt && <span className="small muted">Ultima modifica: {formatDate(evaluatedAt)}</span>}
        </div>
      </form>
    </section>
  );
}

function Review({ cert, questionIds, answers }: { cert: Certification; questionIds: string[]; answers: Record<string, string[]> }) {
  const [filter, setFilter] = useState<'errate' | 'tutte'>('errate');
  const questions = evaluate(cert, questionIds, answers).questions;
  const shown = questions.filter((q) => filter === 'tutte' || !isCorrect(q, answers[q.id] ?? []));
  return (
    <section>
      <div className="row between wrap">
        <h2 className="section-title">Risposte dell'alunno</h2>
        <div className="segmented" role="tablist">
          <button role="tab" aria-selected={filter === 'errate'} className={filter === 'errate' ? 'active' : ''} onClick={() => setFilter('errate')}>
            Solo errate
          </button>
          <button role="tab" aria-selected={filter === 'tutte'} className={filter === 'tutte' ? 'active' : ''} onClick={() => setFilter('tutte')}>
            Tutte
          </button>
        </div>
      </div>
      {shown.length === 0 && <p className="muted">Nessuna risposta errata.</p>}
      <div className="stack">
        {shown.map((q) => (
          <div key={q.id} className="card">
            <QuestionCard
              question={q}
              number={questions.indexOf(q) + 1}
              total={questions.length}
              domainLabel={domainTitle(cert, q.domainId)}
              selected={answers[q.id] ?? []}
              onChange={() => {}}
              revealed
              choiceLabel="Scelta dell'alunno"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
