import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Certification } from '../types';
import { issueExam, useIsTeacher, type IssuedExam } from '../lib/teacher/backend';
import { CreatedLink } from './CreatedLink';

/** Solo per il docente di questo corso: crea con un clic il link a un esame di questa certificazione. */
export function TeacherQuickShare({ cert }: { cert: Certification }) {
  const isTeacher = useIsTeacher(cert.id);
  const [item, setItem] = useState<IssuedExam | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (!isTeacher) return null;
  return (
    <div className="card teacher-cta">
      <div className="row between wrap">
        <strong>Docente</strong>
        <div className="row wrap">
          <button
            className="btn primary small"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              setError(null);
              try {
                setItem(await issueExam(cert));
              } catch (e) {
                setError(e instanceof Error ? e.message : 'Errore');
              }
              setBusy(false);
            }}
          >
            {busy ? 'Creazione…' : item ? 'Crea un altro link' : 'Condividi un esame con un alunno'}
          </button>
          <Link className="btn ghost small" to={`/docente?cert=${cert.id}`}>
            Personalizza
          </Link>
        </div>
      </div>
      {error && <p className="small error-text">{error}</p>}
      {item && <CreatedLink item={item} />}
    </div>
  );
}
