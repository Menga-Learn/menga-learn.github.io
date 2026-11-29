/**
 * Crittografia della sezione docente, solo Web Crypto (nessuna libreria esterna).
 *
 * - Il docente ha una coppia di chiavi ECDH P-256. La chiave pubblica è nel codice
 *   (`config.ts`); quella privata è nel codice solo cifrata con la password del docente
 *   (PBKDF2-SHA256 + AES-GCM), quindi chi legge il sorgente non può usarla.
 * - Il risultato di un alunno viene compresso e cifrato con la chiave pubblica
 *   (ECDH con chiave effimera + AES-GCM): solo il docente può leggerlo o alterarlo
 *   senza che la decifratura fallisca.
 */

const subtle = () => globalThis.crypto.subtle;
const enc = new TextEncoder();
const dec = new TextDecoder();
const ECDH = { name: 'ECDH', namedCurve: 'P-256' } as const;

/* ---------------------------- base64url ----------------------------- */

export function toB64url(bytes: Uint8Array): string {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function fromB64url(text: string): Uint8Array<ArrayBuffer> {
  const clean = text.trim().replace(/-/g, '+').replace(/_/g, '/');
  if (!/^[A-Za-z0-9+/]*$/.test(clean)) throw new Error('Codice non valido.');
  const bin = atob(clean + '='.repeat((4 - (clean.length % 4)) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/* ---------------------------- compressione --------------------------- */

async function pipe(data: Uint8Array<ArrayBuffer>, stream: CompressionStream | DecompressionStream): Promise<Uint8Array<ArrayBuffer>> {
  const out = new Blob([data]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

export const deflate = (data: Uint8Array<ArrayBuffer>) => pipe(data, new CompressionStream('deflate-raw'));
export const inflate = (data: Uint8Array<ArrayBuffer>) => pipe(data, new DecompressionStream('deflate-raw'));

/** JSON → testo compatto per un link (compresso + base64url). */
export async function packJson(value: unknown): Promise<string> {
  return toB64url(await deflate(enc.encode(JSON.stringify(value))));
}

export async function unpackJson<T>(text: string): Promise<T> {
  return JSON.parse(dec.decode(await inflate(fromB64url(text)))) as T;
}

/* ------------------------- chiavi del docente ------------------------ */

export interface LockedKey {
  /** iterazioni PBKDF2 */
  iterations: number;
  salt: string;
  iv: string;
  /** chiave privata (JWK) cifrata con AES-GCM */
  data: string;
}

async function passwordKey(password: string, salt: Uint8Array<ArrayBuffer>, iterations: number) {
  const base = await subtle().importKey('raw', enc.encode(password.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
  return subtle().deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, base, { name: 'AES-GCM', length: 256 }, false, [
    'encrypt',
    'decrypt',
  ]);
}

/** Cifra la chiave privata con una password (usato dallo script di generazione). */
export async function lockPrivateKey(privateJwk: JsonWebKey, password: string, iterations = 600_000): Promise<LockedKey> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await passwordKey(password, salt, iterations);
  const data = new Uint8Array(await subtle().encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(privateJwk))));
  return { iterations, salt: toB64url(salt), iv: toB64url(iv), data: toB64url(data) };
}

/** Restituisce la chiave privata (JWK) se la password è giusta, altrimenti lancia un errore. */
export async function unlockPrivateKey(locked: LockedKey, password: string): Promise<JsonWebKey> {
  const key = await passwordKey(password, fromB64url(locked.salt), locked.iterations);
  try {
    const plain = await subtle().decrypt({ name: 'AES-GCM', iv: fromB64url(locked.iv) }, key, fromB64url(locked.data));
    return JSON.parse(dec.decode(plain)) as JsonWebKey;
  } catch {
    throw new Error('Password non corretta.');
  }
}

export async function generateTeacherKeys(): Promise<{ publicJwk: JsonWebKey; privateJwk: JsonWebKey }> {
  const pair = (await subtle().generateKey(ECDH, true, ['deriveKey'])) as CryptoKeyPair;
  const publicJwk = await subtle().exportKey('jwk', pair.publicKey);
  const privateJwk = await subtle().exportKey('jwk', pair.privateKey);
  return {
    publicJwk: { kty: publicJwk.kty, crv: publicJwk.crv, x: publicJwk.x, y: publicJwk.y },
    privateJwk: { kty: privateJwk.kty, crv: privateJwk.crv, x: privateJwk.x, y: privateJwk.y, d: privateJwk.d },
  };
}

/** La chiave privata corrisponde alla chiave pubblica indicata? */
export function sameKey(privateJwk: JsonWebKey, publicJwk: JsonWebKey): boolean {
  return privateJwk.x === publicJwk.x && privateJwk.y === publicJwk.y && !!privateJwk.d;
}

/* ----------------------- cifratura dei risultati --------------------- */

const VERSION = 1;

async function aesFromEcdh(privateKey: CryptoKey, publicKey: CryptoKey) {
  return subtle().deriveKey({ name: 'ECDH', public: publicKey }, privateKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

/** Cifra un oggetto per il docente. Restituisce un testo base64url adatto a un link. */
export async function sealForTeacher(value: unknown, teacherPublicJwk: JsonWebKey): Promise<string> {
  const teacher = await subtle().importKey('jwk', { ...teacherPublicJwk, key_ops: [] }, ECDH, false, []);
  const eph = (await subtle().generateKey(ECDH, true, ['deriveKey'])) as CryptoKeyPair;
  const aes = await aesFromEcdh(eph.privateKey, teacher);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plain = await deflate(enc.encode(JSON.stringify(value)));
  const cipher = new Uint8Array(await subtle().encrypt({ name: 'AES-GCM', iv }, aes, plain));
  const ephRaw = new Uint8Array(await subtle().exportKey('raw', eph.publicKey)); // 65 byte
  const out = new Uint8Array(1 + ephRaw.length + iv.length + cipher.length);
  out.set([VERSION], 0);
  out.set(ephRaw, 1);
  out.set(iv, 1 + ephRaw.length);
  out.set(cipher, 1 + ephRaw.length + iv.length);
  return toB64url(out);
}

/** Decifra un risultato con la chiave privata del docente. */
export async function openAsTeacher<T>(sealed: string, teacherPrivateJwk: JsonWebKey): Promise<T> {
  let bytes: Uint8Array<ArrayBuffer>;
  try {
    bytes = fromB64url(sealed);
  } catch {
    throw new Error('Il codice del risultato non è valido.');
  }
  if (bytes.length < 1 + 65 + 12 + 16 || bytes[0] !== VERSION) throw new Error('Il codice del risultato non è valido o è incompleto.');
  try {
    const priv = await subtle().importKey('jwk', { ...teacherPrivateJwk, key_ops: ['deriveKey'] }, ECDH, false, ['deriveKey']);
    const eph = await subtle().importKey('raw', bytes.slice(1, 66), ECDH, false, []);
    const aes = await aesFromEcdh(priv, eph);
    const plain = await subtle().decrypt({ name: 'AES-GCM', iv: bytes.slice(66, 78) }, aes, bytes.slice(78));
    return JSON.parse(dec.decode(await inflate(new Uint8Array(plain)))) as T;
  } catch {
    throw new Error('Impossibile leggere il risultato: il link è incompleto, è stato modificato o non è destinato a questo docente.');
  }
}
