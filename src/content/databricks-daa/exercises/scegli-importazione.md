## Scenario

Il team di analisi deve portare in Databricks dati da sei fonti diverse:

1. un file Excel con gli obiettivi di vendita 2027, inviato una volta dalla direzione;
2. i file JSON dei clic del sito, che arrivano ogni pochi minuti in un bucket S3;
3. le opportunità commerciali in Salesforce, da aggiornare ogni giorno;
4. i prezzi dei concorrenti venduti da un fornitore che pubblica un listing a pagamento;
5. i dati di magazzino di un'azienda partner, che usa a sua volta Databricks e non vuole inviare copie;
6. il tasso di cambio del giorno, disponibile solo tramite un'API REST.

## Consegna

Per ogni fonte scegli il metodo di importazione e motiva la scelta.

<!-- SOLUZIONE -->

| # | Metodo | Motivo |
|---|---|---|
| 1 | **Upload dall'interfaccia** (Add or upload data) | File singolo e occasionale: anteprima, schema dedotto e tabella Delta gestita in pochi clic |
| 2 | **Auto Loader** (o una streaming table con `read_files`) | File che arrivano di continuo: caricamento incrementale, ogni file una volta sola, evoluzione dello schema |
| 3 | **Lakeflow Connect** (connettore Salesforce) | Connettore gestito per applicazioni aziendali, con aggiornamenti incrementali verso Unity Catalog |
| 4 | **Databricks Marketplace** | Prodotto di dati di terze parti; dopo l'accordo compare come catalog |
| 5 | **Delta Sharing** | Condivisione in tempo reale tra organizzazioni senza copia dei dati |
| 6 | **Notebook che chiama l'API**, pianificato con un **job** | Le API si leggono con codice (es. Python `requests`) e si scrivono in una tabella Delta |

**Varianti accettabili**: per il punto 2 anche `COPY INTO` pianificato (idempotente, ma pensato per caricamenti batch). Per il punto 5, se il partner fosse nello stesso metastore basterebbero i privilegi di Unity Catalog.
