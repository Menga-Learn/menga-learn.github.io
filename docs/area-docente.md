# Area docente

Sezione riservata all'amministratore per assegnare un esame a un alunno e valutarne il risultato.
Funziona senza server: tutto passa nei link.

## Come si usa

1. Apri `https://menga-learn.github.io/#/docente` ed entra con la password del docente.
   Il dispositivo resta abilitato finché non premi **Esci da questo dispositivo**; in alto compare la voce **Docente**.
2. Crea il link: dalla pagina di una certificazione con **Condividi un esame con un alunno** (un clic, impostazioni
   della simulazione) oppure dall'area docente scegliendo nome dell'alunno, numero di domande e minuti.
3. Invia il link all'alunno (Copia, WhatsApp, Email).
4. L'alunno fa l'esame (le risposte restano salvate anche se ricarica la pagina) e alla consegna ti invia il
   link del risultato con un pulsante. Se in **Dove ricevi i risultati** hai indicato email o WhatsApp, il
   destinatario è già compilato.
5. Apri il link del risultato sul tuo dispositivo: vedi punteggio, dettaglio per dominio e tutte le risposte,
   e puoi salvare voto e note.

## Sicurezza

- La chiave pubblica del docente è in `src/lib/teacher/config.ts`; la chiave privata è nello stesso file ma
  cifrata con la password (PBKDF2-SHA256, 600.000 iterazioni + AES-GCM).
- Il risultato è compresso e cifrato con la chiave pubblica (ECDH P-256 + AES-GCM): solo chi conosce la password
  può leggerlo, e un link modificato non si apre.
- Le domande e le soluzioni sono comunque nel codice del sito, come per il resto dell'app: un alunno esperto
  potrebbe trovarle. Il sistema è pensato per la formazione, non per esami con valore legale.
- Risultati e valutazioni restano solo nel browser del docente.

## Cambiare password o chiavi

```bash
# nuova password, stessa chiave (i link già inviati continuano a funzionare)
DOCENTE_PASSWORD_ATTUALE="vecchia" DOCENTE_PASSWORD="nuova" node scripts/docente-chiavi.ts --solo-password
# nuove chiavi e password casuale (i risultati dei link già inviati non saranno più leggibili)
node scripts/docente-chiavi.ts
```
