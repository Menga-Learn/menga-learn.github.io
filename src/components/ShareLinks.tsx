import { useState } from 'react';
import { canNativeShare, copyText, mailtoUrl, nativeShare, whatsappUrl } from '../lib/teacher/share';

interface Props {
  /** link da condividere */
  url: string;
  /** titolo (oggetto dell'email, menu di sistema) */
  title: string;
  /** testo che accompagna il link */
  message: string;
  email?: string;
  whatsapp?: string;
  /** mostra il link per intero in un campo selezionabile */
  showField?: boolean;
}

/** Pulsanti per inviare un link: copia, WhatsApp, email e condivisione del sistema. */
export function ShareLinks({ url, title, message, email, whatsapp, showField = true }: Props) {
  const [copied, setCopied] = useState<boolean | null>(null);
  const full = `${message}\n\n${url}`;
  return (
    <div className="share">
      {showField && (
        <input className="share-field" readOnly value={url} onFocus={(e) => e.currentTarget.select()} aria-label="Link da condividere" />
      )}
      <div className="row wrap">
        <button
          type="button"
          className="btn primary"
          onClick={async () => setCopied(await copyText(url))}
        >
          {copied ? 'Link copiato ✓' : 'Copia link'}
        </button>
        <a className="btn" href={whatsappUrl(full, whatsapp)} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
        <a className="btn" href={mailtoUrl(title, full, email)}>
          Email
        </a>
        {canNativeShare() && (
          <button type="button" className="btn" onClick={() => nativeShare(title, message, url)}>
            Altro…
          </button>
        )}
      </div>
      {copied === false && <p className="small muted">Copia non riuscita: seleziona il link qui sopra e copialo a mano.</p>}
    </div>
  );
}
