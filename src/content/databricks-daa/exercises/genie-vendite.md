## Scenario

Il reparto vendite vuole un Genie space per fare domande come "quanto abbiamo fatturato in Lombardia a novembre?" o "quali sono i 10 clienti con più resi?". Dopo due settimane di prova emergono problemi:

- Genie interpreta "fatturato" come somma lorda, ma in azienda il fatturato è al netto di IVA e resi;
- alla domanda "vendite dell'anno fiscale" usa l'anno solare (l'anno fiscale inizia il 1° luglio);
- alcuni utenti ricevono un errore di permessi pur vedendo lo spazio;
- lo spazio contiene 18 tabelle, comprese alcune bronze con colonne dai nomi criptici (`c_01`, `amt_x`).

## Consegna

1. Descrivi come configureresti lo spazio da capo.
2. Indica come risolvi ciascun problema.
3. Spiega come verifichi che le modifiche migliorano davvero le risposte.

<!-- SOLUZIONE -->

**1. Configurazione**

- **Dati**: solo le tabelle **gold** necessarie (fatti vendite, dimensioni cliente, prodotto, data, resi) o una **metric view**; via le tabelle bronze.
- **Metadati**: commenti chiari su tabelle e colonne in Unity Catalog, chiavi primarie ed esterne dichiarate per guidare i join.
- **Warehouse**: un SQL warehouse serverless dimensionato per gli utenti previsti.
- **Istruzioni** brevi: definizioni dei termini aziendali, convenzioni su date e valute.
- **Query di esempio** per le domande più frequenti e **domande di esempio** per guidare gli utenti.

**2. Problemi**

| Problema | Soluzione |
|---|---|
| Fatturato lordo | Definire il fatturato netto in un **trusted asset** (funzione SQL o query parametrica) o come misura in una **metric view**, e citarlo nelle istruzioni |
| Anno fiscale | Istruzione esplicita ("l'anno fiscale N va dal 1° luglio N-1 al 30 giugno N") e/o una colonna `anno_fiscale` nella dimensione data |
| Errore di permessi | Le query girano con le credenziali dell'utente: concedere `SELECT` (con `USE CATALOG`/`USE SCHEMA`) sulle tabelle e **CAN USE** sul warehouse, non solo il permesso sullo spazio |
| Tabelle e colonne criptiche | Rimuovere le bronze; se servono colonne, rinominarle o commentarle e aggiornare i metadati dello spazio |

**3. Verifica**

- Creare un insieme di **benchmark**: domande reali con la SQL attesa (comprese quelle sul fatturato e sull'anno fiscale).
- Eseguire i benchmark **prima e dopo** le modifiche e confrontare l'accuratezza.
- Continuare a seguire la scheda **Monitoring**: feedback negativi e domande senza risposta indicano le prossime correzioni.
