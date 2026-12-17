È il cuore della sezione con il peso maggiore (20%). Le domande mostrano spesso una query e chiedono il risultato o la variante corretta.

## Aggregazioni

~~~sql
SELECT regione,
       count(*)                          AS ordini,
       count(DISTINCT id_cliente)        AS clienti,
       approx_count_distinct(id_cliente) AS clienti_stima,  -- molto più veloce su grandi volumi
       avg(importo)                      AS media,           -- uguale a mean()
       sum(importo)                      AS totale,
       percentile_approx(importo, 0.5)   AS mediana
FROM prod.vendite.ordini
GROUP BY regione
HAVING sum(importo) > 10000          -- filtra i gruppi, dopo l'aggregazione
ORDER BY totale DESC;
~~~

- `WHERE` filtra le **righe** prima di raggruppare, `HAVING` filtra i **gruppi** dopo.
- `GROUP BY ALL` raggruppa automaticamente per tutte le colonne non aggregate.
- Per una panoramica statistica rapida: `DESCRIBE TABLE EXTENDED`, il profilo dei dati nei risultati o `summary()`/`describe()` in un notebook; in SQL `min`, `max`, `stddev`, `percentile_approx`.
- `avg()` e `count(colonna)` **ignorano i NULL**.

## Join

| Join | Righe restituite |
|---|---|
| `INNER JOIN` | Solo le coppie con corrispondenza |
| `LEFT JOIN` | Tutte le righe di sinistra; NULL a destra se manca la corrispondenza |
| `RIGHT JOIN` | Tutte le righe di destra |
| `FULL OUTER JOIN` | Tutte le righe di entrambe |
| `LEFT ANTI JOIN` | Righe di sinistra **senza** corrispondenza (es. clienti senza ordini) |
| `LEFT SEMI JOIN` | Righe di sinistra **con** almeno una corrispondenza, senza duplicarle |
| `CROSS JOIN` | Tutte le combinazioni |

Join su **più chiavi**:

~~~sql
SELECT o.*, l.prezzo
FROM prod.vendite.ordini o
LEFT JOIN prod.vendite.listino l
  ON o.id_prodotto = l.id_prodotto AND o.paese = l.paese;
~~~

Attenzione: se la tabella di destra ha **più righe per chiave**, il join **moltiplica** le righe e le somme risultano gonfiate. È un classico errore da "correggere la query".

## Operazioni di insieme

| Operatore | Effetto |
|---|---|
| `UNION` | Unisce ed **elimina i duplicati** |
| `UNION ALL` | Unisce **mantenendo** tutti i duplicati (più veloce) |
| `INTERSECT` | Righe presenti in entrambe |
| `EXCEPT` | Righe della prima che non sono nella seconda |

Le query unite devono avere lo **stesso numero di colonne** con tipi compatibili; i nomi delle colonne vengono dalla prima query.

## Ordinare e filtrare

~~~sql
SELECT * FROM prod.vendite.ordini
WHERE data_ordine BETWEEN '2026-01-01' AND '2026-03-31'
  AND paese IN ('IT', 'FR')
  AND nota ILIKE '%urgente%'
ORDER BY importo DESC NULLS LAST, data_ordine
LIMIT 10;
~~~

Per i "primi N per gruppo" si usano le funzioni finestra:

~~~sql
SELECT * FROM prod.vendite.ordini
QUALIFY rank() OVER (PARTITION BY regione ORDER BY importo DESC) <= 3;
~~~
