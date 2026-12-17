In Databricks SQL ogni query gira su un **SQL warehouse**, e mentre la scrivi puoi farti aiutare da **Genie Code**, l'assistente AI della piattaforma (già *Databricks Assistant*).

## Il SQL warehouse

Un SQL warehouse è una risorsa di **compute dedicata a SQL**: esegue le query del SQL editor, delle dashboard AI/BI, degli alert, dei Genie space e degli strumenti BI esterni collegati via JDBC/ODBC (Power BI, Tableau...). I dati non stanno nel warehouse: stanno nelle tabelle Delta di Unity Catalog, e il warehouse li legge applicando i permessi.

| Tipo | Caratteristiche |
|---|---|
| **Serverless** | Avvio in pochi secondi, gestito da Databricks, scala in automatico; è la scelta consigliata |
| **Pro** | Compute nel tuo account cloud, supporta le funzioni avanzate (es. federation, pipeline) |
| **Classic** | Funzionalità di base, avvio più lento |

Le impostazioni da conoscere:

- **Dimensione** (2X-Small ... 4X-Large): una taglia più grande rende **più veloce una singola query** pesante.
- **Scaling** (min e max *cluster*): più cluster gestiscono **più utenti contemporanei**. Se le query restano in coda quando molti analisti lavorano insieme, aumenta il massimo dei cluster, non la taglia.
- **Auto stop**: il warehouse si spegne dopo un periodo di inattività e si paga solo quando lavora.
- **Photon** è sempre attivo nei SQL warehouse.

Per usare un warehouse serve il permesso **CAN USE**; chi lo amministra ha **CAN MANAGE**.

## Genie Code

Genie Code è disponibile nel SQL editor, nei notebook e nelle dashboard. Conosce i metadati di Unity Catalog (nomi, commenti, tipi) delle tabelle a cui hai accesso. Puoi:

- **generare** una query da una richiesta in linguaggio naturale ("totale vendite per mese del 2026 per regione");
- **spiegare** una query complessa scritta da altri;
- **correggere** un errore: dopo un errore compare l'opzione per farlo diagnosticare (*Diagnose error* / `/fix`);
- **ottimizzare** o riformattare una query;
- lavorare **in linea** nella cella o nell'editor con la scorciatoia `Cmd+I` / `Ctrl+I`.

Buone pratiche: indica nomi completi delle tabelle o usa `@` per citarle, rileggi sempre la query proposta e controlla il risultato. Genie Code rispetta i permessi: non può vedere né interrogare tabelle che tu non puoi leggere.

> Per le domande: "query lente perché tanti utenti sono in coda" → più cluster (scaling); "una sola query enorme è lenta" → taglia maggiore; "spegnere quando non si usa" → auto stop.
