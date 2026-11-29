import { getCert } from '../lib/catalog';
import { examInviteText } from '../lib/teacher/exam';
import type { IssuedExam } from '../lib/teacher/backend';
import { ShareLinks } from './ShareLinks';

/** Link d'esame appena creato, con i pulsanti per inviarlo all'alunno. */
export function CreatedLink({ item }: { item: IssuedExam }) {
  const cert = getCert(item.exam.c);
  if (!cert) return null;
  return (
    <div className="created-link" role="status">
      <p>
        <strong>Link pronto</strong>
        {item.exam.n ? ` per ${item.exam.n}` : ''}: {item.exam.q.length} domande di {cert.code}
        {item.exam.m > 0 ? `, ${item.exam.m} minuti` : ', senza limite di tempo'}. Invialo all'alunno:
      </p>
      <ShareLinks url={item.link} title={`Esame ${cert.code} su Menga Learn`} message={examInviteText(cert, item.exam)} />
    </div>
  );
}
