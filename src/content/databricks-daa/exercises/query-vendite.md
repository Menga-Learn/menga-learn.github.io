## Scenario

Tabelle disponibili:

- `prod.vendite.ordini` (`id_ordine`, `id_cliente`, `data_ordine`, `canale`, `importo`)
- `prod.vendite.clienti` (`id_cliente`, `nome`, `regione`)
- `prod.vendite.resi` (`id_ordine`, `importo_reso`), al massimo un reso per ordine.

## Consegna

Scrivi le query per:

1. il fatturato netto (importo meno resi) per regione nel 2026, solo per le regioni sopra i 50.000 €, in ordine decrescente;
2. l'elenco dei clienti che non hanno mai ordinato;
3. i 3 ordini di importo maggiore per ogni canale;
4. il numero approssimato di clienti distinti per mese.

<!-- SOLUZIONE -->

~~~sql
-- 1. fatturato netto per regione
SELECT c.regione,
       sum(o.importo - coalesce(r.importo_reso, 0)) AS fatturato_netto
FROM prod.vendite.ordini o
JOIN prod.vendite.clienti c ON c.id_cliente = o.id_cliente
LEFT JOIN prod.vendite.resi r ON r.id_ordine = o.id_ordine
WHERE o.data_ordine >= '2026-01-01' AND o.data_ordine < '2027-01-01'
GROUP BY c.regione
HAVING fatturato_netto > 50000
ORDER BY fatturato_netto DESC;

-- 2. clienti senza ordini
SELECT c.*
FROM prod.vendite.clienti c
LEFT ANTI JOIN prod.vendite.ordini o ON o.id_cliente = c.id_cliente;

-- 3. top 3 ordini per canale
SELECT *
FROM prod.vendite.ordini
QUALIFY row_number() OVER (PARTITION BY canale ORDER BY importo DESC) <= 3;

-- 4. clienti distinti per mese (stima)
SELECT date_trunc('MONTH', data_ordine) AS mese,
       approx_count_distinct(id_cliente) AS clienti
FROM prod.vendite.ordini
GROUP BY ALL
ORDER BY mese;
~~~

**Punti chiave**

- Il `LEFT JOIN` sui resi con `coalesce(..., 0)` evita di perdere gli ordini senza reso (un `INNER JOIN` li escluderebbe e `importo - NULL` darebbe NULL).
- `HAVING` filtra il gruppo dopo l'aggregazione; in Databricks SQL si può usare l'alias della colonna.
- Il filtro sulle date con `>=` e `<` evita problemi con orari e include tutto il 31 dicembre.
- Al punto 2 vanno bene anche `NOT EXISTS` o `LEFT JOIN ... WHERE o.id_cliente IS NULL`.
