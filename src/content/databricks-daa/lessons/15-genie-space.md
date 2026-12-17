Un **Genie space** (in inglese ora anche *Genie agent*) permette agli utenti di business di **fare domande in linguaggio naturale** sui dati e ottenere risposte con tabelle e grafici. Genie traduce la domanda in **SQL**, la esegue su un SQL warehouse e mostra la query usata.

## I componenti

| Componente | A cosa serve |
|---|---|
| **Dati** | Le tabelle e viste di Unity Catalog su cui Genie può lavorare (meglio poche, pulite e ben documentate) |
| **SQL warehouse** | Il compute che esegue le query generate (serverless o pro) |
| **Istruzioni** | Testo con il contesto di dominio: significato dei termini, regole aziendali, formati ("l'anno fiscale inizia a luglio", "fatturato = importo netto senza IVA") |
| **Query SQL di esempio** | Coppie domanda → SQL che insegnano a Genie come rispondere a domande tipiche |
| **Funzioni SQL** | Funzioni di Unity Catalog per logiche complesse e certificate |
| **Domande di esempio** | Suggerimenti mostrati all'utente per iniziare |

Le query di esempio **con parametri** e le funzioni SQL sono **trusted asset** (risorse affidabili): quando Genie risponde usando uno di essi, la risposta è segnata come **Trusted**, cioè calcolata con una logica verificata dall'autore dello spazio.

## Creare un Genie space

1. Dalla sezione **Genie** scegli *New*, seleziona le tabelle e il warehouse.
2. Cura i **metadati** in Unity Catalog: commenti chiari su tabelle e colonne, nomi comprensibili, chiavi primarie ed esterne dichiarate (aiutano i join).
3. Scrivi istruzioni **brevi e specifiche**, evitando contraddizioni.
4. Aggiungi query di esempio per le domande più importanti e trasforma in trusted asset le metriche critiche.
5. Prova lo spazio con domande reali prima di condividerlo.

## Buone pratiche

- Uno spazio per **un ambito** (es. vendite), non tutto il data warehouse.
- Preferisci tabelle **gold** o **metric view**: Genie risponde meglio su dati già modellati.
- Se una risposta è sbagliata, correggi la **causa** (metadato, istruzione, esempio), non solo la singola risposta.
- Genie rispetta i permessi di Unity Catalog: ogni utente vede solo i dati che può leggere.
