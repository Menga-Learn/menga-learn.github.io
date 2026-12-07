import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { certifications } from '../content';
import { areas } from '../content/areas';
import { getCert } from '../lib/catalog';
import { evaluate, examInviteText, formatDate } from '../lib/teacher/exam';
import { canTeach, deleteExam, issueExam, listExams, listResults, signOut, useAuth, type ExamRow, type IssuedExam, type ResultRow } from '../lib/teacher/backend';
import { ShareLinks } from '../components/ShareLinks';
import { CreatedLink } from '../components/CreatedLink';
import { TeacherGate } from '../components/TeacherGate';
import { Breadcrumbs } from '../components/Layout';

export function TeacherPage() {
  return (
    <TeacherGate>
      <Dashboard />
    </TeacherGate>
  );
}

function Dashboard() {
  const auth = useAuth();
  const [exams, setExams] = useState<ExamRow[] | null>(null);
  const [results, setResults] = useState<ResultRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [e, r] = await Promise.all([listExams(), listResults()]);
      setExams(e);
      setResults(r);
    } catch {
      setError('Impossibile caricare i dati. Controlla la connessione e riprova.');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="teacher">
      <Breadcrumbs items={[{ label: 'Certificazioni', to: '/' }, { label: 'Area docente' }]} />
      <div className="row between wrap">
        <div>
          <h1>Area docente</h1>
          <p className="lead">Crea un esame, invia il link a un alunno e valuta il risultato che ti arriva in automatico.</p>
        </div>
        <div className="teacher-account">
          <span className="small muted">{auth.email}</span>
          <button className="btn ghost small" onClick={() => signOut()}>
            Esci
          </button>
        </div>
      </div>
      <NewExam onCreated={load} />
      {error && (
        <p className="error-text">
          {error}{' '}
          <button className="btn small" onClick={load}>
            Riprova
          </button>
        </p>
      )}
      <Results results={results} exams={exams} loading={loading} onReload={load} />
      <Issued exams={exams} results={results} onChange={load} />
    </div>
  );
}

function NewExam({ onCreated }: { onCreated: () => void }) {
  const [params] = useSearchParams();
  const auth = useAuth();
  const mine = certifications.filter((c) => canTeach(auth, c.id));
  const [certId, setCertId] = useState(() => {
    const wanted = getCert(params.get('cert') ?? '');
    return (wanted && canTeach(auth, wanted.id) ? wanted.id : mine[0]?.id) ?? '';
  });
  const cert = getCert(certId);
  const [student, setStudent] = useState('');
  const [count, setCount] = useState<number | ''>('');
  const [minutes, setMinutes] = useState<number | ''>('');
  const [showScore, setShowScore] = useState(false);
  const [created, setCreated] = useState<IssuedExam | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!cert) return null;
  const maxCount = cert.questions.length;

  return (
    <section className="card">
      <h2 className="h3">Nuovo esame per un alunno</h2>
      <form
        className="teacher-form"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError(null);
          try {
            const item = await issueExam(cert, {
              student,
              count: count === '' ? undefined : count,
              minutes: minutes === '' ? undefined : minutes,
              showScore,
            });
            setCreated(item);
            setStudent('');
            onCreated();
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Creazione non riuscita.');
          }
          setBusy(false);
        }}
      >
        <label className="field wide">
          <span>Certificazione</span>
          <select
            value={certId}
            onChange={(e) => {
              setCertId(e.target.value);
              setCount('');
              setMinutes('');
              setCreated(null);
            }}
          >
            {areas.map((a) => {
              const list = mine.filter((c) => c.area === a.id);
              return list.length === 0 ? null : (
                <optgroup key={a.id} label={a.name}>
                  {list.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code} · {c.title}
                    </option>
                  ))}
                </optgroup>
              );
            })}
          </select>
        </label>
        <label className="field">
          <span>Nome dell'alunno (facoltativo)</span>
          <input value={student} onChange={(e) => setStudent(e.target.value)} placeholder="es. Marco Rossi" />
        </label>
        <label className="field">
          <span>Domande (max {maxCount})</span>
          <input
            type="number"
            min={1}
            max={maxCount}
            value={count}
            placeholder={String(Math.min(maxCount, cert.exam.simulationQuestions))}
            onChange={(e) => setCount(e.target.value === '' ? '' : Number(e.target.value))}
          />
        </label>
        <label className="field">
          <span>Minuti (0 = senza limite)</span>
          <input
            type="number"
            min={0}
            max={600}
            value={minutes}
            placeholder={String(cert.exam.durationMinutes)}
            onChange={(e) => setMinutes(e.target.value === '' ? '' : Number(e.target.value))}
          />
        </label>
        <label className="check-field wide">
          <input type="checkbox" checked={showScore} onChange={(e) => setShowScore(e.target.checked)} />
          <span>Mostra all'alunno il numero di risposte corrette alla consegna (le soluzioni restano nascoste)</span>
        </label>
        <div className="wide">
          <button className="btn primary" type="submit" disabled={busy}>
            {busy ? 'Creazione…' : 'Crea link d’esame'}
          </button>
        </div>
        {error && <p className="small error-text wide">{error}</p>}
      </form>
      {created && <CreatedLink item={created} />}
    </section>
  );
}

function Results({ results, exams, loading, onReload }: { results: ResultRow[] | null; exams: ExamRow[] | null; loading: boolean; onReload: () => void }) {
  const byExam = new Map((exams ?? []).map((e) => [e.id, e]));
  return (
    <section className="card">
      <div className="row between wrap">
        <h2 className="h3">Risultati ricevuti</h2>
        <button className="btn ghost small" onClick={onReload} disabled={loading}>
          {loading ? 'Aggiornamento…' : 'Aggiorna'}
        </button>
      </div>
      {results === null ? (
        <p className="muted">{loading ? 'Caricamento…' : ''}</p>
      ) : results.length === 0 ? (
        <p className="muted">Nessun risultato ancora. Appena un alunno consegna, lo trovi qui.</p>
      ) : (
        <ul className="plain teacher-list">
          {results.map((r) => {
            const exam = byExam.get(r.esame_id);
            const cert = exam ? getCert(exam.cert_id) : undefined;
            const ev = cert && exam ? evaluate(cert, exam.domande, r.risposte) : null;
            return (
              <li key={r.id}>
                <Link to={`/docente/r/${r.id}`} className="teacher-item">
                  <span>
                    <strong>{r.alunno}</strong>
                    <span className="small muted">
                      {' '}
                      · {cert?.code ?? exam?.cert_id ?? '—'} · consegnato il {formatDate(r.consegnato_il)}
                    </span>
                  </span>
                  <span className="row">
                    {ev && (
                      <span className={`pill ${ev.result.passed ? 'ok' : 'ko'}`}>
                        {ev.result.correct}/{ev.result.total} · {ev.result.scaled}
                      </span>
                    )}
                    {r.voto ? <span className="pill">Voto: {r.voto}</span> : <span className="pill warn">Da valutare</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function Issued({ exams, results, onChange }: { exams: ExamRow[] | null; results: ResultRow[] | null; onChange: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  if (!exams || exams.length === 0) return null;
  const delivered = new Set((results ?? []).map((r) => r.esame_id));
  return (
    <section className="card">
      <h2 className="h3">Link inviati</h2>
      <ul className="plain teacher-list">
        {exams.map((e) => (
          <IssuedRow
            key={e.id}
            exam={e}
            delivered={delivered.has(e.id)}
            open={open === e.id}
            onToggle={() => setOpen(open === e.id ? null : e.id)}
            onChange={onChange}
          />
        ))}
      </ul>
    </section>
  );
}

function IssuedRow({ exam, delivered, open, onToggle, onChange }: { exam: ExamRow; delivered: boolean; open: boolean; onToggle: () => void; onChange: () => void }) {
  const [confirm, setConfirm] = useState(false);
  const cert = getCert(exam.cert_id);
  return (
    <li>
      <div className="teacher-item">
        <span>
          <strong>{exam.alunno || 'Alunno senza nome'}</strong>
          <span className="small muted">
            {' '}
            · {cert?.code ?? exam.cert_id} · {exam.domande.length} domande · creato il {formatDate(exam.creato_il)}
          </span>
        </span>
        <span className="row wrap">
          <span className={`pill ${delivered ? 'ok' : ''}`}>{delivered ? 'Consegnato' : 'In attesa'}</span>
          {!delivered && (
            <button className="btn ghost small" onClick={onToggle} aria-expanded={open}>
              {open ? 'Chiudi' : 'Invia di nuovo'}
            </button>
          )}
          {confirm ? (
            <>
              <button
                className="btn danger small"
                onClick={async () => {
                  await deleteExam(exam.id).catch(() => {});
                  onChange();
                }}
              >
                {delivered ? 'Elimina anche il risultato' : 'Conferma'}
              </button>
              <button className="btn ghost small" onClick={() => setConfirm(false)}>
                Annulla
              </button>
            </>
          ) : (
            <button className="btn ghost small" onClick={() => setConfirm(true)}>
              Elimina
            </button>
          )}
        </span>
      </div>
      {open && cert && (
        <ShareLinks
          url={exam.link}
          title={`Esame ${cert.code} su Menga Learn`}
          message={examInviteText(cert, { n: exam.alunno ?? undefined, m: exam.minuti, q: exam.domande })}
        />
      )}
    </li>
  );
}
