import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { certifications } from '../../content';
import { fromB64url, packJson, toB64url, unpackJson } from './codec';
import { createAssignedExam, evaluate, examInviteText, parseAssignedExam } from './exam';
import { submitResult } from './backend';
import * as config from './supabaseConfig';

const cert = certifications[0];

describe('area docente: link', () => {
  it('base64url è reversibile', () => {
    const bytes = new Uint8Array([0, 1, 250, 251, 252, 253, 254, 255]);
    expect([...fromB64url(toB64url(bytes))]).toEqual([...bytes]);
  });

  it('packJson comprime e ripristina', async () => {
    const value = { a: 'àèì', n: [1, 2, 3] };
    expect(await unpackJson(await packJson(value))).toEqual(value);
  });

  it('crea un esame con le domande della certificazione e lo rilegge dal link', async () => {
    const exam = createAssignedExam(cert, { student: ' Marco ', count: 5, minutes: 10 });
    expect(exam.q).toHaveLength(5);
    expect(new Set(exam.q).size).toBe(5);
    expect(exam.n).toBe('Marco');
    expect(exam.m).toBe(10);
    expect(exam.id).toMatch(/^[a-z0-9]{12}$/);
    expect(exam.q.every((id) => cert.questions.some((q) => q.id === id))).toBe(true);
    expect(await parseAssignedExam(await packJson(exam))).toEqual(exam);
    await expect(parseAssignedExam('non-valido')).rejects.toThrow();
    expect(examInviteText(cert, exam)).toContain('Marco');
  });

  it('usa la durata e il numero di domande della simulazione se non indicati', () => {
    const exam = createAssignedExam(cert);
    expect(exam.q).toHaveLength(Math.min(cert.questions.length, cert.exam.simulationQuestions));
    expect(exam.m).toBe(cert.exam.durationMinutes);
  });

  it('valuta le risposte', () => {
    const exam = createAssignedExam(cert, { count: 4 });
    const answers = Object.fromEntries(exam.q.map((id) => [id, cert.questions.find((q) => q.id === id)!.correct]));
    answers[exam.q[0]] = [];
    const ev = evaluate(cert, [...exam.q, 'domanda-rimossa'], answers);
    expect(ev.result.correct).toBe(3);
    expect(ev.result.total).toBe(4);
    expect(ev.missing).toBe(1);
  });
});

describe('area docente: consegna', () => {
  const sub = {
    examId: 'abc',
    name: 'Marco',
    answers: { q1: ['a'] },
    startedAt: '2026-01-01T10:00:00.000Z',
    submittedAt: '2026-01-01T11:00:00.000Z',
    durationSeconds: 3600,
    timeUp: false,
  };

  it('senza configurazione non invia nulla', async () => {
    const f = vi.fn();
    if (!config.SUPABASE_URL) expect(await submitResult(sub, f)).toBe('rejected');
    if (!config.SUPABASE_URL) expect(f).not.toHaveBeenCalled();
  });
});

describe('area docente: regole del database', () => {
  const sql = readFileSync(new URL('../../../supabase/area-docente.sql', import.meta.url), 'utf8');
  it('tutte le tabelle hanno RLS attiva', () => {
    for (const t of ['ml_docenti', 'ml_esami', 'ml_risultati', 'ml_progressi']) expect(sql).toContain(`alter table public.${t} enable row level security`);
  });
  it("l'alunno può solo inserire e solo su esami aperti", () => {
    expect(sql).toMatch(/for insert to anon, authenticated with check \(public\.ml_esame_aperto\(esame_id\)/);
    expect(sql).toContain('revoke select, update, delete on public.ml_risultati from anon');
  });
  it('il docente vede solo i propri corsi', () => {
    expect(sql).toContain('using (public.ml_is_docente_di(cert_id)) with check (public.ml_is_docente_di(cert_id))');
    expect(sql).toContain('using (public.ml_docente_di_esame(esame_id)) with check (public.ml_docente_di_esame(esame_id))');
  });
  it('ogni utente legge e scrive solo i propri progressi', () => {
    expect(sql).toContain('using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))');
    expect(sql).toContain('revoke all on public.ml_progressi from anon');
  });
});
