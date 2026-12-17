## Photon

**Photon** è il motore di esecuzione **vettorizzato** di Databricks, scritto in C++ e compatibile con le API di Spark. Non richiede modifiche al codice.

- È **attivo di default** sui SQL warehouse e sul compute serverless.
- Accelera soprattutto query SQL e DataFrame su tabelle **Delta e Parquet**: scansioni, filtri, **join**, **aggregazioni**, ordinamenti, scritture, `MERGE`.
- Benefici: query più veloci, quindi costo totale spesso inferiore, e prestazioni migliori su dati larghi e grandi volumi.
- **Non** accelera il codice che non passa dal motore SQL: UDF Python riga per riga, RDD, librerie esterne. In quei casi la query gira comunque, ma quelle parti non usano Photon.

Nel profilo di una query puoi vedere quanta parte del tempo è stata eseguita in Photon.

## Trovare le query lente

### Query history

La pagina **Query history** elenca le query eseguite sui warehouse (e sul serverless): testo, utente, warehouse, durata, stato, righe lette. Si filtra per utente, periodo, warehouse e stato. Gli stessi dati sono nella tabella di sistema `system.query.history`, utile per trovare in SQL le query più lente o più costose:

~~~sql
SELECT executed_by, statement_text, total_duration_ms
FROM system.query.history
WHERE start_time > current_date() - INTERVAL 7 DAYS
ORDER BY total_duration_ms DESC
LIMIT 20;
~~~

### Query insights e Query profile

Aprendo una query dalla history trovi gli **insights** (suggerimenti automatici, per esempio "molti file letti: valuta il clustering") e il **Query profile**: il piano eseguito come grafo di operatori, con tempo, righe e memoria per ognuno.

Cosa cercare nel profilo:

| Segnale | Possibile causa e rimedio |
|---|---|
| **Scan** che legge quasi tutti i file per restituire poche righe | Filtro che non sfrutta il layout: liquid clustering sulla colonna filtrata |
| Join che produce **molte più righe** del previsto | Chiave di join sbagliata o incompleta |
| **Spill** su disco | Troppi dati in memoria: warehouse più grande o query più selettiva |
| Molto tempo in **coda** prima dell'esecuzione | Concorrenza: aumentare i cluster del warehouse |
| Lettura di tutte le colonne | `SELECT *` evitabile: seleziona solo le colonne utili |

I **log** (eventi del warehouse, log di errore della query) aiutano invece a capire perché una query **fallisce**.
