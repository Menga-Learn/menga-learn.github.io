# Area docente

Sezione riservata al docente per assegnare un esame a un alunno e valutarne il risultato.
Il docente entra con Google; i risultati arrivano in automatico tramite Supabase.

## Come si usa

1. Apri `https://menga-learn.github.io/#/docente` e premi **Accedi con Google**. Su quel dispositivo resti
   riconosciuto: in alto compare la voce **Docente** e nelle pagine delle certificazioni il pulsante per condividere un esame.
2. Crea il link: dalla pagina di una certificazione con **Condividi un esame con un alunno** (un clic, impostazioni
   della simulazione) oppure dall'area docente scegliendo nome dell'alunno, numero di domande e minuti.
3. Invia il link all'alunno (Copia, WhatsApp, Email).
4. L'alunno fa l'esame senza registrarsi (le risposte restano salvate se ricarica la pagina). Alla consegna il
   risultato viene salvato su Supabase: se è offline può ritentare l'invio.
5. Nell'area docente trovi il risultato: punteggio, dettaglio per dominio, tutte le risposte, e puoi salvare voto e note.

## Configurazione (una volta)

Le tabelle stanno nel progetto Supabase già usato da Menga Dress (il piano gratuito ammette 2 progetti):
hanno tutte il prefisso `ml_`, così non si mescolano con quelle di Menga Dress.

1. In Google Cloud, nell'ID client OAuth usato dal progetto Supabase, l'URI di reindirizzamento
   `https://<progetto>.supabase.co/auth/v1/callback` è lo stesso: non serve aggiungerne altri.
2. In Supabase: Authentication → Providers → Google attivo (se Menga Dress lo usa già, non va toccato);
   Authentication → URL Configuration → Redirect URLs: **aggiungi** `https://menga-learn.github.io/**`
   senza cambiare il Site URL di Menga Dress.
3. SQL Editor: esegui `supabase/area-docente.sql`, poi `insert into public.ml_docenti (email) values ('<email Google del docente>');`
4. Inserisci Project URL e chiave anon/publishable in `src/lib/teacher/supabaseConfig.ts`.

## Sicurezza

- URL e chiave anon sono pubblici per natura; i dati sono protetti dalle regole RLS:
  - solo un'email presente in `ml_docenti` può leggere e modificare esami e risultati;
  - chiunque (l'alunno senza login) può solo **inserire** un risultato per un esame esistente e non ancora consegnato.
- La chiave `service_role` non va mai nel codice.
- Le domande e le soluzioni sono nel codice del sito, come per il resto dell'app: il sistema è pensato per la
  formazione, non per esami con valore legale.
