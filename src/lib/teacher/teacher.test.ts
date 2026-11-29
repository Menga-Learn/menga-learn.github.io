import { describe, expect, it } from 'vitest';
import { certifications } from '../../content';
import { LOCKED_KEY, PUBLIC_KEY } from './config';
import {
  fromB64url,
  generateTeacherKeys,
  lockPrivateKey,
  openAsTeacher,
  packJson,
  sameKey,
  sealForTeacher,
  toB64url,
  unlockPrivateKey,
  unpackJson,
} from './crypto';
import { createAssignedExam, evaluate, extractResultCode, normalizePhone, type StudentSubmission } from './exam';

const cert = certifications[0];

describe('sezione docente: crittografia', () => {
  it('base64url è reversibile', () => {
    const bytes = new Uint8Array([0, 1, 250, 251, 252, 253, 254, 255]);
    expect([...fromB64url(toB64url(bytes))]).toEqual([...bytes]);
  });

  it('packJson comprime e ripristina', async () => {
    const value = { a: 'àèì', n: [1, 2, 3] };
    expect(await unpackJson(await packJson(value))).toEqual(value);
  });

  it('solo la password giusta sblocca la chiave privata', async () => {
    const { privateJwk, publicJwk } = await generateTeacherKeys();
    const locked = await lockPrivateKey(privateJwk, 'segreta', 1000);
    const back = await unlockPrivateKey(locked, 'segreta');
    expect(sameKey(back, publicJwk)).toBe(true);
    await expect(unlockPrivateKey(locked, 'sbagliata')).rejects.toThrow('Password non corretta');
  });

  it('un risultato si legge solo con la chiave del docente e non si può alterare', async () => {
    const teacherKeys = await generateTeacherKeys();
    const other = await generateTeacherKeys();
    const sealed = await sealForTeacher({ ciao: 'docente' }, teacherKeys.publicJwk);
    expect(await openAsTeacher(sealed, teacherKeys.privateJwk)).toEqual({ ciao: 'docente' });
    await expect(openAsTeacher(sealed, other.privateJwk)).rejects.toThrow();
    const tampered = sealed.slice(0, -4) + (sealed.endsWith('AAAA') ? 'BBBB' : 'AAAA');
    await expect(openAsTeacher(tampered, teacherKeys.privateJwk)).rejects.toThrow();
  });

  it('la configurazione pubblicata è coerente', () => {
    expect(PUBLIC_KEY.crv).toBe('P-256');
    expect(PUBLIC_KEY.d).toBeUndefined();
    expect(LOCKED_KEY.iterations).toBeGreaterThanOrEqual(600_000);
  });
});

describe('sezione docente: esami', () => {
  it('crea un esame con le domande della certificazione', () => {
    const exam = createAssignedExam(cert, { student: ' Marco ', count: 5, minutes: 10, whatsapp: '+39 333 123 4567' });
    expect(exam.q).toHaveLength(5);
    expect(new Set(exam.q).size).toBe(5);
    expect(exam.n).toBe('Marco');
    expect(exam.m).toBe(10);
    expect(exam.w).toBe('393331234567');
    expect(exam.q.every((id) => cert.questions.some((q) => q.id === id))).toBe(true);
  });

  it('usa la durata e il numero di domande della simulazione se non indicati', () => {
    const exam = createAssignedExam(cert);
    expect(exam.q).toHaveLength(Math.min(cert.questions.length, cert.exam.simulationQuestions));
    expect(exam.m).toBe(cert.exam.durationMinutes);
  });

  it('valuta le risposte e il link completo resta di dimensioni ragionevoli', async () => {
    const exam = createAssignedExam(cert);
    const answers = Object.fromEntries(exam.q.map((id) => [id, cert.questions.find((q) => q.id === id)!.correct]));
    const sub: StudentSubmission = {
      v: 1,
      exam,
      name: 'Marco',
      answers,
      startedAt: '2026-01-01T10:00:00.000Z',
      submittedAt: '2026-01-01T11:00:00.000Z',
      durationSeconds: 3600,
      timeUp: false,
    };
    const ev = evaluate(cert, sub);
    expect(ev.result.correct).toBe(exam.q.length);
    expect(ev.result.passed).toBe(true);
    expect(ev.missing).toBe(0);
    const keys = await generateTeacherKeys();
    const sealed = await sealForTeacher(sub, keys.publicJwk);
    expect(sealed.length).toBeLessThan(4000);
    expect(extractResultCode(`Ecco: https://menga-learn.github.io/#/docente/risultato/${sealed}`)).toBe(sealed);
  });

  it('normalizza i numeri WhatsApp', () => {
    expect(normalizePhone('0039 333-1234567')).toBe('393331234567');
    expect(normalizePhone('')).toBe('');
  });
});
