**Databricks Marketplace** è un mercato aperto per scambiare **prodotti di dati**: dataset, notebook, modelli AI, dashboard di esempio e Databricks Apps. Si basa su **Delta Sharing**, il protocollo aperto di condivisione dei dati.

## Come funziona

- I **provider** pubblicano un *listing*: può essere **gratuito** e immediato oppure **su richiesta** (il provider approva o concorda condizioni commerciali).
- Il **consumer** sfoglia il Marketplace dal workspace, ottiene l'accesso e il prodotto compare come un **catalog** in Unity Catalog, interrogabile subito con SQL.
- I dati sono **condivisi in tempo reale**, non copiati: quando il provider li aggiorna, il consumer vede la versione aggiornata.
- Grazie a Delta Sharing si possono condividere dati anche con chi **non usa Databricks** (connettori aperti per pandas, Power BI, Spark e altri).

## Perché è utile a un analista

- Arricchire le analisi con dati esterni (meteo, dati demografici, prezzi di mercato) senza costruire pipeline di ingestione.
- Partire da notebook e dashboard di esempio forniti dal provider.
- I permessi restano governati da Unity Catalog: chi gestisce il catalog condiviso decide quali gruppi possono leggerlo con `GRANT`.

## Marketplace o Delta Sharing diretto?

| Esigenza | Strumento |
|---|---|
| Rendere un prodotto di dati **scopribile** da molte organizzazioni | Marketplace (listing pubblico) |
| Condividere con un **partner noto** | Delta Sharing (share e recipient), oppure un listing **privato** sul Marketplace |
| Condividere tra workspace della **stessa** azienda e metastore | Basta Unity Catalog con i permessi |

> Per le domande: "dati di terze parti già pronti, senza ETL, che si aggiornano da soli" → **Marketplace**; il meccanismo sottostante è **Delta Sharing**.
