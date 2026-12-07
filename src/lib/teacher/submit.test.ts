import { describe, expect, it, vi } from 'vitest';

vi.mock('./supabaseConfig', () => ({ SUPABASE_URL: 'https://demo.supabase.co', SUPABASE_ANON_KEY: 'chiave-anon' }));
const { submitResult } = await import('./backend');

const sub = {
  examId: 'abc',
  name: 'Marco',
  answers: { q1: ['a'] },
  startedAt: '2026-01-01T10:00:00.000Z',
  submittedAt: '2026-01-01T11:00:00.000Z',
  durationSeconds: 3600,
  timeUp: true,
};

describe('consegna del risultato a Supabase', () => {
  it('invia una riga alla tabella risultati con la chiave anon', async () => {
    const f = vi.fn(async () => new Response(null, { status: 201 }));
    expect(await submitResult(sub, f as unknown as typeof fetch)).toBe('ok');
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://demo.supabase.co/rest/v1/ml_risultati');
    expect((init.headers as Record<string, string>).apikey).toBe('chiave-anon');
    expect(JSON.parse(init.body as string)).toMatchObject({ esame_id: 'abc', alunno: 'Marco', tempo_scaduto: true, risposte: { q1: ['a'] } });
  });

  it('distingue già consegnato, rifiutato e offline', async () => {
    expect(await submitResult(sub, (async () => new Response(null, { status: 409 })) as unknown as typeof fetch)).toBe('already');
    expect(await submitResult(sub, (async () => new Response(null, { status: 401 })) as unknown as typeof fetch)).toBe('rejected');
    expect(await submitResult(sub, (async () => { throw new TypeError('rete'); }) as unknown as typeof fetch)).toBe('offline');
  });
});
