import type { ReactNode } from 'react';
import { canTeach, signInWithGoogle, signOut, useAuth } from '../lib/teacher/backend';
import { EmptyState } from './Layout';

/** Mostra i contenuti solo a chi è docente di almeno un corso; altrimenti l'accesso con Google o lo stato del collegamento. */
export function TeacherGate({ children, intro }: { children: ReactNode; intro?: string }) {
  const auth = useAuth();
  if (canTeach(auth)) return <>{children}</>;
  if (auth.status === 'off') {
    return (
      <EmptyState title="Area docente in configurazione">
        <p>Il collegamento con il servizio che riceve i risultati non è ancora attivo.</p>
      </EmptyState>
    );
  }
  if (auth.status === 'loading') return <p className="muted">Verifica dell’accesso…</p>;
  return (
    <section className="card teacher-login">
      <h1 className="h2">Area docente</h1>
      {auth.status === 'user' ? (
        <>
          <p>
            L’account <strong>{auth.email}</strong> non è abilitato come docente. I tuoi progressi di studio sono comunque salvati sul tuo account.
          </p>
          <button className="btn" onClick={() => signOut()}>
            Esci e usa un altro account
          </button>
        </>
      ) : (
        <>
          <p className="muted">{intro ?? 'Sezione riservata al docente di Menga Learn.'}</p>
          <button className="btn primary google-btn" onClick={() => signInWithGoogle()}>
            <GoogleIcon />
            Accedi con Google
          </button>
        </>
      )}
      {auth.error && <p className="small error-text">{auth.error}</p>}
    </section>
  );
}

export function GoogleIcon() {
  return (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.2 3.5-8.8z" />
        <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
        <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8z" />
        <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
      </svg>
  );
}
