import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { applyTheme, nextTheme, readTheme, type ThemeChoice } from '../lib/theme';
import { signInWithGoogle, signOut, useAuth, useIsTeacher } from '../lib/teacher/backend';
import { useSyncStatus } from '../lib/progressSync';
import { GoogleIcon } from './TeacherGate';

const THEME_LABEL: Record<ThemeChoice, string> = { auto: 'Auto', light: 'Chiaro', dark: 'Scuro' };
const THEME_ICON: Record<ThemeChoice, ReactNode> = {
  auto: (
    <>
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
    </>
  ),
  light: (
    <>
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <path
        d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
  dark: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="currentColor" />,
};

function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeChoice>(readTheme);
  const next = nextTheme(theme);
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => {
        applyTheme(next);
        setTheme(next);
      }}
      title={`Tema: ${THEME_LABEL[theme]} (passa a ${THEME_LABEL[next]})`}
      aria-label={`Tema: ${THEME_LABEL[theme]}. Passa a ${THEME_LABEL[next]}`}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        {THEME_ICON[theme]}
      </svg>
      <span className="theme-label">{THEME_LABEL[theme]}</span>
    </button>
  );
}

const SYNC_LABEL = { spento: '', sincronizzo: 'Sincronizzazione…', salvato: 'Progressi salvati sul tuo account', errore: 'Progressi non ancora salvati online: riprovo alla prossima modifica' };

function AccountMenu() {
  const auth = useAuth();
  const sync = useSyncStatus();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false;
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);
  if (auth.status === 'off' || auth.status === 'loading') return null;
  if (auth.status === 'guest') {
    return (
      <button type="button" className="account-btn" onClick={() => signInWithGoogle()} title="Accedi con Google per salvare i progressi sul tuo account">
        <GoogleIcon />
        <span className="account-label">Accedi</span>
      </button>
    );
  }
  const email = auth.email ?? '';
  return (
    <details className="account-menu" ref={ref}>
      <summary className="account-btn" title={email} aria-label={`Account ${email}`}>
        <span className="account-avatar" aria-hidden="true">
          {(email[0] ?? '?').toUpperCase()}
        </span>
      </summary>
      <div className="account-pop card">
        <strong className="small">{email}</strong>
        {sync !== 'spento' && <span className={`small ${sync === 'errore' ? 'error-text' : 'muted'}`}>{SYNC_LABEL[sync]}</span>}
        <button type="button" className="btn ghost small" onClick={() => signOut()}>
          Esci
        </button>
      </div>
    </details>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  const isAdmin = useIsTeacher();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <header className="topbar">
        <div className="container topbar-inner">
          <Link to="/" className="brand" aria-label="Menga Learn, home">
            <img src="./logo.svg" width="32" height="32" alt="" />
            <span className="wordmark">
              Menga <span>Learn</span>
            </span>
          </Link>
          <nav className="topnav">
            <NavLink to="/" end>
              Certificazioni
            </NavLink>
            {isAdmin && <NavLink to="/docente">Docente</NavLink>}
            <NavLink to="/info">Info</NavLink>
            <ThemeToggle />
            <AccountMenu />
          </nav>
        </div>
      </header>
      <main className="container main">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container small muted">
          Contenuti originali a scopo di studio. Non affiliato a Microsoft né ad altri enti certificatori; le domande
          non provengono dagli esami reali.
          {!isAdmin && (
            <>
              {' · '}
              <Link to="/docente">Area docente</Link>
            </>
          )}
        </div>
      </footer>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Percorso di navigazione">
      {items.map((it, i) => (
        <span key={i}>
          {i > 0 && <span className="sep">/</span>}
          {it.to ? <Link to={it.to}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <h2>{title}</h2>
      {children}
    </div>
  );
}
