import { useSyncExternalStore } from 'react';
import { mergeProgress, progress, sanitizeState, type ProgressState } from './progress';

/**
 * Salvataggio dei progressi sull'account Google (tabella Supabase `ml_progressi`, una riga per utente).
 * All'accesso i progressi di questo dispositivo vengono uniti a quelli dell'account, senza perdere nulla;
 * poi ogni modifica viene salvata anche online, con un piccolo ritardo per raggruppare le risposte.
 * Il browser resta la copia di lavoro: senza rete si continua a studiare e si sincronizza dopo.
 */

/** Il minimo del client Supabase che serve qui (facile da simulare nei test). */
export interface ProgressRemote {
  load(): Promise<unknown | null>;
  save(state: ProgressState): Promise<void>;
}

export type SyncStatus = 'spento' | 'sincronizzo' | 'salvato' | 'errore';

let status: SyncStatus = 'spento';
const listeners = new Set<() => void>();
function setStatus(s: SyncStatus) {
  status = s;
  listeners.forEach((l) => l());
}

let stop: (() => Promise<void>) | null = null;

export async function startProgressSync(remote: ProgressRemote, delayMs = 1500): Promise<void> {
  await stopProgressSync();
  setStatus('sincronizzo');
  let active = true;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let dirty = false;

  const flush = async () => {
    if (timer) clearTimeout(timer);
    timer = null;
    if (!active || !dirty) return;
    dirty = false;
    try {
      await remote.save(progress.get());
      if (active) setStatus('salvato');
    } catch {
      dirty = true;
      if (active) setStatus('errore');
    }
  };
  const onHide = () => {
    if (document.visibilityState === 'hidden') void flush();
  };
  let unsubscribe = () => {};
  stop = () => {
    const pending = flush(); // salva l'ultima modifica prima di fermarsi
    active = false;
    unsubscribe();
    globalThis.document?.removeEventListener('visibilitychange', onHide);
    return pending;
  };

  try {
    const stored = await remote.load();
    if (!active) return;
    const merged = stored ? mergeProgress(sanitizeState(stored), progress.get()) : progress.get();
    progress.replace(merged);
    await remote.save(merged);
    if (!active) return;
    setStatus('salvato');
  } catch {
    if (active) setStatus('errore');
    dirty = true;
  }
  if (!active) return;
  unsubscribe = progress.subscribe(() => {
    dirty = true;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => void flush(), delayMs);
  });
  globalThis.document?.addEventListener('visibilitychange', onHide);
}

export async function stopProgressSync(): Promise<void> {
  const s = stop;
  stop = null;
  await s?.();
  setStatus('spento');
}

export function useSyncStatus(): SyncStatus {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => status,
    () => status,
  );
}
