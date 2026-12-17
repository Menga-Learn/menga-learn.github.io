Questa lezione copre tre obiettivi: unire tabelle Delta a sorgenti **federate**, creare **materialized view** e distinguere **streaming table** e **viste dinamiche**.

## Lakehouse Federation

Con Lakehouse Federation interroghi un database esterno (PostgreSQL, MySQL, SQL Server, Snowflake, BigQuery, Redshift...) **senza copiarne i dati**. Un amministratore crea una **connection** e un **foreign catalog**; da quel momento le tabelle esterne si usano come le altre, con i permessi di Unity Catalog.

~~~sql
CREATE CONNECTION crm_pg TYPE postgresql
OPTIONS (host 'crm.azienda.it', port '5432', user secret('crm', 'utente'), password secret('crm', 'password'));

CREATE FOREIGN CATALOG crm USING CONNECTION crm_pg OPTIONS (database 'crm');

-- join tra un sistema esterno e una tabella Delta
SELECT c.segmento, sum(o.importo) AS totale
FROM crm.public.clienti AS c
JOIN prod.vendite.ordini AS o ON o.id_cliente = c.id
GROUP BY c.segmento;
~~~

La federation è ideale per analisi esplorative o dati che cambiano spesso nel sistema d'origine. Per query frequenti e pesanti conviene invece **importare** i dati (o creare una materialized view sopra la tabella federata), così da non sovraccaricare il database sorgente.

## Materialized view

Una **materialized view** salva il risultato di una query e lo **aggiorna** (quando possibile in modo incrementale). È perfetta per aggregazioni costose lette spesso da dashboard.

~~~sql
CREATE OR REPLACE MATERIALIZED VIEW prod.gold.vendite_giornaliere
SCHEDULE EVERY 1 HOUR
AS SELECT data_ordine, regione, sum(importo) AS totale, count(*) AS ordini
   FROM prod.vendite.ordini
   GROUP BY data_ordine, regione;

REFRESH MATERIALIZED VIEW prod.gold.vendite_giornaliere;  -- aggiornamento manuale
~~~

## Streaming table

Una **streaming table** elabora i dati **in modo incrementale**: ogni nuova riga della sorgente (file in arrivo, una coda, una tabella append-only) viene letta **una volta sola**.

~~~sql
CREATE OR REFRESH STREAMING TABLE prod.bronze.clic
AS SELECT * FROM STREAM read_files('/Volumes/prod/landing/clic', format => 'json');
~~~

| | Materialized view | Streaming table |
|---|---|---|
| Sorgente | Qualsiasi query (join, aggregazioni) | Dati che crescono solo in aggiunta |
| Aggiornamento | Ricalcola il risultato (incrementale quando può) | Elabora solo le righe nuove |
| Uso tipico | Aggregati gold per la BI | Ingestione continua, bronze/silver |

## Viste dinamiche

Una **vista dinamica** cambia ciò che mostra in base a **chi la interroga**, usando `current_user()` o `is_account_group_member()`. Serve per sicurezza a livello di riga o di colonna. Non salva dati: è una vista normale con logica di accesso.

~~~sql
CREATE VIEW prod.gold.v_clienti AS
SELECT id, nome,
       CASE WHEN is_account_group_member('crm') THEN email ELSE '***' END AS email,
       regione
FROM prod.vendite.clienti
WHERE is_account_group_member('direzione') OR regione = 'Nord';
~~~

> Una vista dinamica **non precalcola nulla**: la differenza con una materialized view è che la seconda conserva il risultato per velocizzare le letture.
