import type { LockedKey } from './crypto';

// File generato da `node scripts/docente-chiavi.ts`: non modificarlo a mano.
// La chiave privata è cifrata con la password del docente: senza password è inutilizzabile.

/** Chiave pubblica del docente: cifra i risultati degli alunni. */
export const PUBLIC_KEY: JsonWebKey = {"kty":"EC","crv":"P-256","x":"p7XBM3gmA0F2xFlxWauh5iNj2klb6oKJfZGq0LLwiYc","y":"CAqtJ4lozIRPJSKLfAZL-osmiADyWLL61rGE7acHVeo"};

/** Chiave privata del docente, cifrata con la sua password. */
export const LOCKED_KEY: LockedKey = {"iterations":600000,"salt":"480dYr0xdXlL9oH_tePM6A","iv":"7R1wNlZ-RLCd60dB","data":"ZkueY64N4IssJ9gy1dMNXO4uvk3Kd8axSSNB772tNNfrkCdgZMqreI96pkKao8rXW7vz7_oNKuzVcxbadhUCr67E5lQS4I_oaWlIp5lE0plJlcV-JBOW0RHa-vqTOQAFxMW0SgSLzVyaridzyfGXhs8UB44D8gH-MTn7R5b0XfJ_57gKeNgsI39Akgr-4vkvyVTnycUD5kSIjN9Z3uNpkErn4SIU0hzgsDNu6dtyy56FDAiXL_ozufCl_Pd5j2dO"};
