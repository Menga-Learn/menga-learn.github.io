## Audit e storia delle tabelle Delta

`DESCRIBE HISTORY` mostra per ogni versione **chi** ha fatto **cosa** e **quando** (operazione, parametri, metriche come righe scritte o eliminate). È uno strumento di **audit** e di validazione:

~~~sql
-- cosa è cambiato tra ieri e oggi?
SELECT * FROM prod.vendite.ordini
EXCEPT
SELECT * FROM prod.vendite.ordini VERSION AS OF 41;

-- confronto di un KPI tra due versioni
SELECT
  (SELECT sum(importo) FROM prod.vendite.ordini)                 AS oggi,
  (SELECT sum(importo) FROM prod.vendite.ordini VERSION AS OF 41) AS prima;
~~~

Se sulla tabella è attivo il **Change Data Feed**, `table_changes('prod.vendite.ordini', 41)` restituisce le singole righe inserite, aggiornate ed eliminate. Per l'audit degli accessi esistono le tabelle di sistema `system.access.audit`.

## Query history e caching

- Dalla **query history** puoi riaprire una query precedente invece di riscriverla, e confrontare le durate nel tempo.
- I SQL warehouse usano più livelli di **cache**:
  - **cache dei risultati**: se la stessa query viene rieseguita e i dati **non sono cambiati**, il risultato torna subito senza ricalcolo. Si invalida automaticamente quando la tabella viene modificata;
  - **cache su disco**: conserva in locale i file letti di recente, così le query successive sugli stessi dati sono più veloci.
- Per misurare le prestazioni reali di una query durante i test puoi disattivare la cache dei risultati nella sessione: `SET use_cached_result = false;`.

## Predictive Optimization e Liquid Clustering

**Predictive Optimization** esegue in automatico la manutenzione delle **tabelle gestite** di Unity Catalog: `OPTIMIZE` (compattazione dei file piccoli), `VACUUM` e raccolta delle statistiche. Non serve pianificare job di manutenzione.

**Liquid clustering** organizza i dati in base alle colonne più usate nei filtri, così le query leggono meno file. Sostituisce partizionamento e Z-order e le chiavi si possono cambiare senza riscrivere la tabella.

~~~sql
ALTER TABLE prod.vendite.ordini CLUSTER BY (data_ordine, id_cliente);  -- chiavi scelte da te
ALTER TABLE prod.vendite.ordini CLUSTER BY AUTO;                       -- chiavi scelte da Databricks
~~~

Con il clustering **automatico** (`CLUSTER BY AUTO`, che richiede Predictive Optimization) Databricks osserva i filtri delle query e sceglie o cambia le chiavi da solo.

| Situazione | Scelta |
|---|---|
| Tabelle gestite di cui nessuno cura la manutenzione | Predictive Optimization |
| I filtri cambiano nel tempo o non sai quali colonne scegliere | `CLUSTER BY AUTO` |
| Filtri stabili e noti sempre sulle stesse colonne | `CLUSTER BY (colonne)` |
| Tabelle piccolissime | Nessun beneficio rilevante |

## Correggere una query

Gli errori più frequenti nelle domande "fai restituire il risultato atteso":

1. **filtro sul lato sbagliato** di un `LEFT JOIN`: una condizione su una colonna della tabella di destra nel `WHERE` trasforma il left join in un inner join; va spostata nella `ON`;
2. **righe duplicate** per un join su una chiave non univoca;
3. `WHERE` usato al posto di `HAVING` per filtrare un aggregato;
4. **NULL** dimenticati (`= NULL` invece di `IS NULL`, `<>` che esclude i NULL);
5. `UNION` che elimina duplicati voluti (serviva `UNION ALL`);
6. divisione intera o tipi stringa nei confronti (`'10' > '9'` è falso come stringa).
