import { useState } from 'react';
import { teacher } from '../lib/teacher/store';

/** Accesso alla sezione docente con la password dell'amministratore. */
export function TeacherLogin({ intro }: { intro?: string }) {
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <section className="card teacher-login">
      <h1 className="h2">Area docente</h1>
      <p className="muted">{intro ?? 'Questa sezione è riservata all’amministratore di Menga Learn.'}</p>
      <form
        className="stack"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError(null);
          try {
            await teacher.login(password);
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Accesso non riuscito.');
          } finally {
            setBusy(false);
          }
        }}
      >
        <label className="field">
          <span>Password</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        </label>
        {error && <p className="small error-text">{error}</p>}
        <div>
          <button className="btn primary" type="submit" disabled={busy || !password}>
            {busy ? 'Verifica…' : 'Entra'}
          </button>
        </div>
      </form>
    </section>
  );
}
