import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Certification } from '../types';
import { issueExam, useIsAdmin, type IssuedExam } from '../lib/teacher/store';
import { CreatedLink } from './CreatedLink';

/** Solo per il docente: crea con un clic il link a un esame di questa certificazione. */
export function TeacherQuickShare({ cert }: { cert: Certification }) {
  const isAdmin = useIsAdmin();
  const [item, setItem] = useState<IssuedExam | null>(null);
  const [busy, setBusy] = useState(false);
  if (!isAdmin) return null;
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
              setItem(await issueExam(cert));
              setBusy(false);
            }}
          >
            {item ? 'Crea un altro link' : 'Condividi un esame con un alunno'}
          </button>
          <Link className="btn ghost small" to={`/docente?cert=${cert.id}`}>
            Personalizza
          </Link>
        </div>
      </div>
      {item && <CreatedLink item={item} />}
    </div>
  );
}
