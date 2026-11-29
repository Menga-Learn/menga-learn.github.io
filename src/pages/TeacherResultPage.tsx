import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { getCert, domainTitle } from '../lib/catalog';
import { openAsTeacher } from '../lib/teacher/crypto';
import { evaluate, formatDate, type StudentSubmission } from '../lib/teacher/exam';
import { teacher, useTeacher } from '../lib/teacher/store';
import { formatDuration, isCorrect } from '../lib/quiz';
import { Breadcrumbs, EmptyState } from '../components/Layout';
import { ProgressBar } from '../components/ProgressBar';
import { QuestionCard } from '../components/QuestionCard';
import { TeacherLogin } from '../components/TeacherLogin';
import { accentProps } from '../lib/theme';

/** Apre il link del risultato inviato da un alunno: lo decifra, lo salva e mostra la revisione. */
export function TeacherOpenResultPage() {
  const { code = '' } = useParams();
  const state = useTeacher();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!state.privateKey) return;
    let alive = true;
    openAsTeacher<StudentSubmission>(code, state.privateKey).then(
      (sub) => {
        if (!alive) return;
        if (sub?.v !== 1 || !sub.exam || typeof sub.answers !== 'object') {
          setError('Il risultato non ha un formato riconosciuto.');
          return;
        }
        const key = teacher.addResult(sub);
        navigate(`/docente/r/${encodeURIComponent(key)}`, { replace: true });
      },
      (e: Error) => alive && setError(e.message),
    );
    return () => {
      alive = false;
    };
  }, [code, navigate, state.privateKey]);

  if (!state.privateKey) {
    return <TeacherLogin intro="Un alunno ti ha inviato il risultato di un esame. Accedi come docente per leggerlo." />;
  }
  if (error) {
    return (
      <EmptyState title="Risultato non leggibile">
        <p>{error}</p>
        <p>
          <Link to="/docente">Vai all'area docente</Link>
        </p>
      </EmptyState>
    );
  }
  return <p className="muted">Apertura del risultato…</p>;
}

/** Revisione di un risultato ricevuto, con valutazione del docente. */
export function TeacherReviewPage() {
  const { key = '' } = useParams();
  const state = useTeacher();
  if (!state.privateKey) return <TeacherLogin />;
  const item = state.results.find((r) => r.key === key);
  if (!item) return <Navigate to="/docente" replace />;
  const sub = item.submission;
  const cert = getCert(sub.exam.c);
  const crumbs = (
    <Breadcrumbs items={[{ label: 'Area docente', to: '/docente' }, { label: sub.name || 'Risultato' }]} />
  );
  if (!cert) {
    return (
      <>
        {crumbs}
        <EmptyState title="Certificazione non più disponibile">
          <p>Il risultato riguarda «{sub.exam.c}», che non è più presente in Menga Learn.</p>
        </EmptyState>
      </>
    );
  }
  const { result, questions, missing } = evaluate(cert, sub);
  const pct = Math.round((result.correct / Math.max(1, result.total)) * 100);
  const answered = questions.filter((q) => (sub.answers[q.id] ?? []).length > 0).length;

  return (
    <div className="teacher" {...accentProps(cert)}>
      {crumbs}
      <section className={`card result-head ${result.passed ? 'ok' : 'ko'}`}>
        <div>
          <div className="cert-code">{cert.code}</div>
          <h1 className="h2">{sub.name || 'Alunno senza nome'}</h1>
          <p className="lead">
            {result.correct} risposte corrette su {result.total} ({pct}%) · {result.passed ? 'sopra' : 'sotto'} la soglia di{' '}
            {cert.exam.passingScore}/{cert.exam.maxScore}
          </p>
          <p className="small muted">
            Consegnato il {formatDate(sub.submittedAt)} in {formatDuration(sub.durationSeconds)}
            {sub.exam.m > 0 ? ` su ${sub.exam.m} minuti` : ''}
            {sub.timeUp ? ' (tempo scaduto, consegna automatica)' : ''} · {answered} risposte date su {questions.length}
            {sub.exam.n && sub.exam.n !== sub.name ? ` · link creato per «${sub.exam.n}»` : ''}
          </p>
          {missing > 0 && (
            <p className="small muted">
              {missing} domande del link non sono più nella banca domande e non sono conteggiate.
            </p>
          )}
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
        <Evaluation key={item.key} itemKey={item.key} grade={item.grade} note={item.note} evaluatedAt={item.evaluatedAt} />
      </div>

      <Review cert={cert} sub={sub} />

      <div className="row wrap">
        <Link className="btn" to="/docente">
          Torna all'area docente
        </Link>
        <button
          className="btn ghost"
          onClick={() => {
            teacher.removeResult(item.key);
          }}
        >
          Elimina questo risultato
        </button>
      </div>
    </div>
  );
}

function Evaluation({ itemKey, grade, note, evaluatedAt }: { itemKey: string; grade?: string; note?: string; evaluatedAt?: string }) {
  const [g, setG] = useState(grade ?? '');
  const [n, setN] = useState(note ?? '');
  const [saved, setSaved] = useState(false);
  return (
    <section className="card">
      <h2 className="h3">La tua valutazione</h2>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          teacher.evaluateResult(itemKey, g.trim(), n.trim());
          setSaved(true);
        }}
      >
        <label className="field">
          <span>Voto</span>
          <input value={g} onChange={(e) => { setG(e.target.value); setSaved(false); }} placeholder="es. 8/10, Buono, Idoneo" />
        </label>
        <label className="field">
          <span>Note per l'alunno</span>
          <textarea rows={4} value={n} onChange={(e) => { setN(e.target.value); setSaved(false); }} placeholder="Punti di forza, argomenti da ripassare…" />
        </label>
        <div className="row wrap">
          <button className="btn primary" type="submit" disabled={!g.trim() && !n.trim()}>
            Salva valutazione
          </button>
          {saved && <span className="small">Salvata ✓</span>}
          {!saved && evaluatedAt && <span className="small muted">Ultima modifica: {formatDate(evaluatedAt)}</span>}
        </div>
      </form>
    </section>
  );
}

function Review({ cert, sub }: { cert: NonNullable<ReturnType<typeof getCert>>; sub: StudentSubmission }) {
  const [filter, setFilter] = useState<'errate' | 'tutte'>('errate');
  const questions = evaluate(cert, sub).questions;
  const shown = questions.filter((q) => filter === 'tutte' || !isCorrect(q, sub.answers[q.id] ?? []));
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
              selected={sub.answers[q.id] ?? []}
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
