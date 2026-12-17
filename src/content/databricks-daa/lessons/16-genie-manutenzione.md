## Permessi e condivisione

Per usare un Genie space un utente ha bisogno di:

- un permesso sullo **spazio** (**CAN VIEW/CAN RUN** per fare domande, **CAN EDIT** per modificare istruzioni ed esempi, **CAN MANAGE** per gestire permessi);
- **SELECT** sulle tabelle (e `USE CATALOG`/`USE SCHEMA`), perché le query girano con **le sue credenziali**;
- **CAN USE** sul **SQL warehouse** dello spazio.

Se un utente vede lo spazio ma riceve errori di accesso ai dati, di solito manca il permesso sulle tabelle, non quello sullo spazio.

Modi di condivisione:

- **link** diretto allo spazio, per utenti e gruppi del workspace;
- **incorporamento** (embed) in un sito o in un'applicazione esterna, anche tramite le API di Genie (Conversation API) per creare la propria interfaccia o integrarlo in una Databricks App;
- app per i **canali** di collaborazione come Microsoft Teams o Slack, dove gli utenti fanno domande senza aprire Databricks.

## Monitorare e migliorare

Uno spazio Genie non si "consegna e basta": va curato nel tempo.

| Strumento | Cosa ti dice |
|---|---|
| **Monitoring** | Le domande poste, chi le ha fatte, le risposte e il **feedback** degli utenti (pollice su/giù, richieste di revisione) |
| **Benchmark** | Un insieme di domande con la **risposta SQL attesa**: lo esegui per misurare l'**accuratezza** prima e dopo una modifica |
| Feedback "Fix it" | Correzioni proposte che puoi trasformare in istruzioni o esempi |

Il ciclo di miglioramento:

1. guarda le domande con **feedback negativo** o senza risposta nella scheda di monitoraggio;
2. individua la causa: termine non spiegato, colonna ambigua, join mancante, metrica calcolata in modo diverso;
3. intervieni: aggiorna le **istruzioni**, aggiungi una **query di esempio** o un **trusted asset**, migliora i **commenti** delle colonne in Unity Catalog (e aggiorna i metadati dello spazio dopo modifiche alle tabelle);
4. riesegui i **benchmark** per verificare che l'accuratezza sia salita e che nulla si sia rotto.

> Per le domande: "misurare in modo ripetibile se una modifica migliora Genie" → **benchmark**; "capire cosa chiedono gli utenti" → **monitoring**; "garantire che il KPI ufficiale sia calcolato sempre allo stesso modo" → **trusted asset** (query parametrica o funzione SQL).
