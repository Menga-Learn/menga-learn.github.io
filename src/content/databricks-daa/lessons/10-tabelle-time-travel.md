## Creare tabelle gestite ed esterne

~~~sql
-- tabella gestita: Unity Catalog decide dove salvare i dati
CREATE TABLE prod.analisi.obiettivi (regione STRING, anno INT, obiettivo DECIMAL(12,2));

-- tabella gestita creata da una query (CTAS)
CREATE TABLE prod.analisi.ordini_2026 AS
SELECT * FROM prod.vendite.ordini WHERE year(data_ordine) = 2026;

-- tabella esterna: i file restano nel percorso indicato
CREATE TABLE prod.analisi.log_web
USING DELTA
LOCATION 's3://azienda-dati/log_web/';
~~~

Per una tabella esterna serve una **external location** che copra il percorso e il privilegio `CREATE EXTERNAL TABLE`. Le tabelle **gestite** sono quelle consigliate: beneficiano di Predictive Optimization e di `UNDROP`.

## Unire sorgenti CSV, Parquet e Delta

Un obiettivo chiede di creare una tabella **unificata** da file in formati diversi. In SQL si leggono i file con `read_files` (che deduce lo schema) e si uniscono:

~~~sql
CREATE OR REPLACE TABLE prod.analisi.vendite_unificate AS
SELECT id, data, importo, 'negozi' AS canale
FROM read_files('/Volumes/prod/landing/negozi/', format => 'csv', header => true)
UNION ALL
SELECT id, data, importo, 'web' AS canale
FROM read_files('/Volumes/prod/landing/web/', format => 'parquet')
UNION ALL
SELECT id, data, importo, 'app' AS canale
FROM prod.vendite.ordini_app;           -- già una tabella Delta
~~~

Il risultato è una tabella **Delta** in Unity Catalog, con i vantaggi di ACID, time travel e governance. Attenzione a far coincidere ordine e tipi delle colonne (usa `CAST` se serve).

## Time travel

Ogni scrittura su una tabella Delta crea una **versione**. Puoi leggere i dati del passato:

~~~sql
DESCRIBE HISTORY prod.vendite.ordini;          -- versioni, operazioni, utenti, orari

SELECT * FROM prod.vendite.ordini VERSION AS OF 12;
SELECT * FROM prod.vendite.ordini TIMESTAMP AS OF '2026-12-01 08:00:00';
SELECT * FROM prod.vendite.ordini@v12;         -- sintassi abbreviata

RESTORE TABLE prod.vendite.ordini TO VERSION AS OF 12;   -- riporta indietro la tabella
~~~

| Comando | Cosa fa |
|---|---|
| `VERSION AS OF` / `TIMESTAMP AS OF` | **Legge** una versione passata, senza cambiare nulla |
| `RESTORE TABLE` | **Riporta** la tabella a quella versione (crea una nuova versione) |
| `VACUUM` | Elimina i file non più usati oltre la soglia (7 giorni di default): dopo, le versioni più vecchie non sono più leggibili |

> Il time travel non è un backup a lungo termine: dura finché i file non vengono rimossi da `VACUUM`.
