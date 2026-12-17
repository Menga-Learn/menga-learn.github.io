La sezione sull'importazione pesa poco, ma le domande chiedono di **scegliere il metodo giusto** per ogni situazione.

## I modi per portare dati in Databricks

| Metodo | Quando usarlo |
|---|---|
| **Upload dall'interfaccia** | Un file occasionale (CSV, JSON, Parquet, Excel...) da trasformare in tabella o mettere in un volume |
| **Storage cloud (S3, ADLS, GCS)** | I file sono già in un bucket: si leggono con `read_files`, `COPY INTO` o tabelle esterne |
| **Auto Loader** | File che arrivano di continuo in una cartella: li carica in modo **incrementale**, ognuno una sola volta |
| **Lakeflow Connect** | Connettori gestiti per applicazioni e database aziendali (Salesforce, SQL Server, Google Analytics...) |
| **Delta Sharing** | Dati condivisi da un'altra organizzazione, senza copia |
| **Marketplace** | Prodotti di dati di terze parti, gratuiti o a pagamento |
| **API** | Dati esposti via REST, letti da un notebook pianificato con un job |
| **Lakehouse Federation** | Interrogare un database esterno **senza** importarlo |

## Caricare un file dall'interfaccia

1. Menu **New → Add or upload data** (oppure *Create or modify table*).
2. Trascina il file: Databricks mostra un'anteprima e **deduce lo schema** (puoi correggere nomi e tipi delle colonne).
3. Scegli **catalog** e **schema** di destinazione e il nome della tabella.
4. Crea la tabella: il risultato è una tabella **Delta gestita** in Unity Catalog.

Serve il privilegio `CREATE TABLE` sullo schema (oltre a `USE CATALOG` e `USE SCHEMA`). Per conservare il file così com'è puoi caricarlo in un **volume** (`/Volumes/catalog/schema/volume/`) e leggerlo in SQL:

~~~sql
CREATE TABLE prod.analisi.listino AS
SELECT * FROM read_files('/Volumes/prod/analisi/file/listino.csv',
                         format => 'csv', header => true);
~~~

## COPY INTO

Per caricamenti ripetuti da una cartella, `COPY INTO` è **idempotente**: salta i file già caricati.

~~~sql
COPY INTO prod.vendite.scontrini
FROM 's3://azienda-landing/scontrini/'
FILEFORMAT = CSV
FORMAT_OPTIONS ('header' = 'true')
COPY_OPTIONS ('mergeSchema' = 'true');
~~~

> Per le domande: "un file Excel una tantum" → upload; "migliaia di file al giorno" → Auto Loader; "dati del CRM" → Lakeflow Connect; "dati di un partner senza copiarli" → Delta Sharing; "interrogare Postgres senza importarlo" → Federation.
