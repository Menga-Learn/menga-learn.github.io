import { afterEach, describe, expect, it, vi } from 'vitest';
import { progress, type ProgressState } from './progress';
import { startProgressSync, stopProgressSync } from './progressSync';
import { canTeach } from './teacher/backend';

const cert = (lessons: string[]) => ({ lessons, exercises: [], questions: {}, attempts: [] });

function fakeRemote(stored: unknown) {
  const saves: ProgressState[] = [];
  return { saves, remote: { load: async () => stored, save: async (s: ProgressState) => void saves.push(s) } };
}

afterEach(async () => {
  await stopProgressSync();
  progress.replace({ version: 1, certs: {} });
  vi.useRealTimers();
});

describe('salvataggio dei progressi sull’account', () => {
  it('al primo accesso unisce i progressi del dispositivo a quelli dell’account', async () => {
    progress.replace({ version: 1, certs: { 'pl-300': cert(['locale']) } });
    const { remote, saves } = fakeRemote({ version: 1, certs: { 'pl-300': cert(['account']), 'dp-600': cert(['x']) } });
    await startProgressSync(remote);
    expect(progress.get().certs['pl-300'].lessons.sort()).toEqual(['account', 'locale']);
    expect(progress.get().certs['dp-600'].lessons).toEqual(['x']);
    expect(saves).toHaveLength(1);
  });

  it('ignora dati dell’account non validi', async () => {
    progress.replace({ version: 1, certs: { 'pl-300': cert(['locale']) } });
    await startProgressSync(fakeRemote({ certs: { 'pl-300': 'rotto' } }).remote);
    expect(progress.get().certs['pl-300'].lessons).toEqual(['locale']);
  });

  it('salva le modifiche raggruppandole e salva l’ultima all’uscita', async () => {
    vi.useFakeTimers();
    const { remote, saves } = fakeRemote(null);
    await startProgressSync(remote, 1000);
    progress.setLessonDone('pl-300', 'a', true);
    progress.setLessonDone('pl-300', 'b', true);
    await vi.advanceTimersByTimeAsync(1000);
    expect(saves).toHaveLength(2);
    expect(saves[1].certs['pl-300'].lessons).toEqual(['a', 'b']);
    progress.setLessonDone('pl-300', 'c', true);
    await stopProgressSync();
    expect(saves).toHaveLength(3);
    progress.setLessonDone('pl-300', 'd', true);
    await vi.advanceTimersByTimeAsync(5000);
    expect(saves).toHaveLength(3);
  });
});

describe('docente per corso', () => {
  it('riconosce i corsi del docente', () => {
    const pl = { status: 'user' as const, courses: ['pl-300'] };
    expect(canTeach(pl, 'pl-300')).toBe(true);
    expect(canTeach(pl, 'dp-600')).toBe(false);
    expect(canTeach(pl)).toBe(true);
    expect(canTeach({ status: 'user', courses: ['*'] }, 'dp-600')).toBe(true);
    expect(canTeach({ status: 'user', courses: [] })).toBe(false);
    expect(canTeach({ status: 'guest' }, 'pl-300')).toBe(false);
  });
});
