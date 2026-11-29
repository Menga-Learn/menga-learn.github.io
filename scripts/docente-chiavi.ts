/**
 * Genera le chiavi della sezione docente e scrive `src/lib/teacher/config.ts`.
 *
 *   node scripts/docente-chiavi.ts                 # genera anche una password casuale
 *   DOCENTE_PASSWORD="..." node scripts/docente-chiavi.ts
 *
 * ATTENZIONE: rigenerare le chiavi rende illeggibili i risultati dei link già inviati
 * (quelli creati con la chiave precedente). Per cambiare solo la password senza
 * cambiare chiave usa `--solo-password` con DOCENTE_PASSWORD_ATTUALE.
 */
import { writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { generateTeacherKeys, lockPrivateKey, unlockPrivateKey, type LockedKey } from '../src/lib/teacher/crypto.ts';

const OUT = new URL('../src/lib/teacher/config.ts', import.meta.url);

function randomPassword(): string {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(20));
  const chars = [...bytes].map((b) => alphabet[b % alphabet.length]);
  return [0, 5, 10, 15].map((i) => chars.slice(i, i + 5).join('')).join('-');
}

const password = process.env.DOCENTE_PASSWORD || randomPassword();
let publicJwk: JsonWebKey;
let privateJwk: JsonWebKey;

if (process.argv.includes('--solo-password')) {
  const current = await readFile(OUT, 'utf8');
  const locked = JSON.parse(current.match(/LOCKED_KEY: LockedKey = (\{[\s\S]*?\});/)![1]) as LockedKey;
  publicJwk = JSON.parse(current.match(/PUBLIC_KEY: JsonWebKey = (\{[\s\S]*?\});/)![1]) as JsonWebKey;
  privateJwk = await unlockPrivateKey(locked, process.env.DOCENTE_PASSWORD_ATTUALE ?? '');
} else {
  ({ publicJwk, privateJwk } = await generateTeacherKeys());
}
const locked = await lockPrivateKey(privateJwk, password);

writeFileSync(
  OUT,
  `import type { LockedKey } from './crypto';

// File generato da \`node scripts/docente-chiavi.ts\`: non modificarlo a mano.
// La chiave privata è cifrata con la password del docente: senza password è inutilizzabile.

/** Chiave pubblica del docente: cifra i risultati degli alunni. */
export const PUBLIC_KEY: JsonWebKey = ${JSON.stringify(publicJwk)};

/** Chiave privata del docente, cifrata con la sua password. */
export const LOCKED_KEY: LockedKey = ${JSON.stringify(locked)};
`,
);

console.log('Configurazione scritta in src/lib/teacher/config.ts');
if (!process.env.DOCENTE_PASSWORD) console.log(`Password del docente: ${password}`);
