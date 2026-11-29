import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { certifications } from '../content';
import { areas } from '../content/areas';
import { getCert } from '../lib/catalog';
import { evaluate, extractResultCode, formatDate, type AssignedExam } from '../lib/teacher/exam';
import { examInviteText, issueExam, teacher, useTeacher, type IssuedExam, type ReceivedResult } from '../lib/teacher/store';
import { ShareLinks } from '../components/ShareLinks';
import { CreatedLink } from '../components/CreatedLink';
import { TeacherLogin } from '../components/TeacherLogin';
import { Breadcrumbs } from '../components/Layout';


export function TeacherPage() {
  const state = useTeacher();
  if (!state.privateKey) return <TeacherLogin />;
  return (
    <div className="teacher">
      <Breadcrumbs items={[{ label: 'Certificazioni', to: '/' }, { label: 'Area docente' }]} />
      <div className="row between wrap">
        <div>
          <h1>Area docente</h1>
          <p className="lead">Crea un esame, invia il link a un alunno e valuta il risultato che ti rimanda.</p>
        </div>
        <button className="btn ghost" onClick={() => teacher.logout()}>
          Esci da questo dispositivo
        </button>
      </div>
      <NewExam />
      <Results results={state.results} />
      <Issued issued={state.issued} results={state.results} />
    </div>
  );
}

function NewExam() {
  const [params] = useSearchParams();
  const state = useTeacher();
  const [certId, setCertId] = useState(() => getCert(params.get('cert') ?? '')?.id ?? certifications[0]?.id ?? '');
  const cert = getCert(certId);
  const [student, setStudent] = useState('');
  const [count, setCount] = useState<number | ''>('');
  const [minutes, setMinutes] = useState<number | ''>('');
  const [showScore, setShowScore] = useState(false);
  const [email, setEmail] = useState(state.contact?.email ?? '');
  const [whatsapp, setWhatsapp] = useState(state.contact?.whatsapp ?? '');
  const [created, setCreated] = useState<IssuedExam | null>(null);
  const [busy, setBusy] = useState(false);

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
          teacher.setContact({ email: email.trim() || undefined, whatsapp: whatsapp.trim() || undefined });
          const item = await issueExam(cert, {
            student,
            count: count === '' ? undefined : count,
            minutes: minutes === '' ? undefined : minutes,
            showScore,
          });
          setCreated(item);
          setStudent('');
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
              const list = certifications.filter((c) => c.area === a.id);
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
        <details className="wide">
          <summary className="small">Dove ricevi i risultati</summary>
          <p className="small muted">
            Facoltativi: se li indichi, i pulsanti Email e WhatsApp dell'alunno avranno già te come destinatario. Restano
            salvati solo su questo dispositivo e finiscono dentro i link che crei.
          </p>
          <div className="teacher-form">
            <label className="field">
              <span>La tua email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label className="field">
              <span>Il tuo WhatsApp (con prefisso, es. +39…)</span>
              <input type="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
            </label>
          </div>
        </details>
        <div className="wide">
          <button className="btn primary" type="submit" disabled={busy}>
            {busy ? 'Creazione…' : 'Crea link d’esame'}
          </button>
        </div>
      </form>
      {created && <CreatedLink item={created} />}
    </section>
  );
}

function Results({ results }: { results: ReceivedResult[] }) {
  const [code, setCode] = useState('');
  const navigate = useNavigate();
  return (
    <section className="card">
      <h2 className="h3">Risultati ricevuti</h2>
      <p className="small muted">
        Quando un alunno ti invia il link del risultato, aprilo da questo dispositivo: lo trovi qui. Puoi anche incollarlo
        qui sotto.
      </p>
      <form
        className="row wrap paste-result"
        onSubmit={(e) => {
          e.preventDefault();
          const c = extractResultCode(code);
          if (c) navigate(`/docente/risultato/${c}`);
        }}
      >
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Incolla il link del risultato" aria-label="Link del risultato" />
        <button className="btn" type="submit" disabled={!code.trim()}>
          Apri
        </button>
      </form>
      {results.length === 0 ? (
        <p className="muted">Nessun risultato ancora.</p>
      ) : (
        <ul className="plain teacher-list">
          {results.map((r) => {
            const cert = getCert(r.submission.exam.c);
            const ev = cert ? evaluate(cert, r.submission) : null;
            return (
              <li key={r.key}>
                <Link to={`/docente/r/${encodeURIComponent(r.key)}`} className="teacher-item">
                  <span>
                    <strong>{r.submission.name || 'Alunno senza nome'}</strong>
                    <span className="small muted">
                      {' '}
                      · {cert?.code ?? r.submission.exam.c} · consegnato il {formatDate(r.submission.submittedAt)}
                    </span>
                  </span>
                  <span className="row">
                    {ev && (
                      <span className={`pill ${ev.result.passed ? 'ok' : 'ko'}`}>
                        {ev.result.correct}/{ev.result.total} · {ev.result.scaled}
                      </span>
                    )}
                    {r.grade ? <span className="pill">Voto: {r.grade}</span> : <span className="pill warn">Da valutare</span>}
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

function Issued({ issued, results }: { issued: IssuedExam[]; results: ReceivedResult[] }) {
  const [open, setOpen] = useState<string | null>(null);
  if (issued.length === 0) return null;
  const delivered = new Set(results.map((r) => r.submission.exam.id));
  return (
    <section className="card">
      <h2 className="h3">Link inviati</h2>
      <ul className="plain teacher-list">
        {issued.map((it) => (
          <IssuedRow
            key={it.exam.id}
            item={it}
            delivered={delivered.has(it.exam.id)}
            open={open === it.exam.id}
            onToggle={() => setOpen(open === it.exam.id ? null : it.exam.id)}
          />
        ))}
      </ul>
    </section>
  );
}

function IssuedRow({ item, delivered, open, onToggle }: { item: IssuedExam; delivered: boolean; open: boolean; onToggle: () => void }) {
  const cert = getCert(item.exam.c);
  const e: AssignedExam = item.exam;
  return (
    <li>
      <div className="teacher-item">
        <span>
          <strong>{e.n || 'Alunno senza nome'}</strong>
          <span className="small muted">
            {' '}
            · {cert?.code ?? e.c} · {e.q.length} domande · creato il {formatDate(e.t)}
          </span>
        </span>
        <span className="row">
          <span className={`pill ${delivered ? 'ok' : ''}`}>{delivered ? 'Consegnato' : 'In attesa'}</span>
          <button className="btn ghost small" onClick={onToggle} aria-expanded={open}>
            {open ? 'Chiudi' : 'Invia di nuovo'}
          </button>
          <button className="btn ghost small" onClick={() => teacher.removeIssued(e.id)} aria-label="Elimina dalla lista">
            Elimina
          </button>
        </span>
      </div>
      {open && cert && <ShareLinks url={item.link} title={`Esame ${cert.code} su Menga Learn`} message={examInviteText(cert, e)} />}
    </li>
  );
}
