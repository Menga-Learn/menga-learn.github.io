## Scenario

Un collega ti chiede aiuto: la dashboard "Vendite per categoria" mostra totali troppo alti e mancano gli ordini dei prodotti appena lanciati. La query del dataset è:

~~~sql
SELECT p.categoria, sum(o.importo) AS totale, count(*) AS ordini
FROM prod.vendite.ordini o
LEFT JOIN prod.vendite.prodotti_prezzi p ON o.id_prodotto = p.id_prodotto
WHERE p.listino = 'standard'
  AND o.stato <> 'annullato'
GROUP BY p.categoria;
~~~

Sai che:

- `prodotti_prezzi` contiene **più righe per prodotto** (una per ogni prezzo nel tempo, con `valido_da` e `valido_a`; quella corrente ha `valido_a` NULL) e la colonna `listino`;
- alcuni prodotti nuovi non hanno ancora una riga in `prodotti_prezzi`;
- `stato` è NULL per gli ordini appena inseriti, che vanno conteggiati.

Inoltre la dashboard impiega 40 secondi ad aprirsi e il profilo mostra che la scansione di `ordini` legge tutti i file, anche se la pagina filtra sempre sugli ultimi 30 giorni.

## Consegna

1. Spiega perché i totali sono sbagliati e perché spariscono righe.
2. Riscrivi la query.
3. Proponi un intervento per la lentezza.

<!-- SOLUZIONE -->

**1. I problemi**

- **Totali gonfiati**: il join usa solo `id_prodotto`, ma `prodotti_prezzi` ha una riga per ogni prezzo storico. Ogni ordine viene ripetuto tante volte quante sono le versioni del prezzo, e `sum` e `count` lo contano più volte. Manca la condizione sulla riga corrente (`valido_a IS NULL`).
- **Ordini dei prodotti nuovi spariti**: per i prodotti senza riga in `prodotti_prezzi` il `LEFT JOIN` restituisce NULL nelle colonne di `p`, ma il `WHERE p.listino = 'standard'` scarta proprio quelle righe. Un filtro sulla tabella di destra nel `WHERE` trasforma il left join in un **inner join**: va spostato nella `ON`.
- **Ordini nuovi senza stato spariti**: `o.stato <> 'annullato'` è NULL (non vero) quando `stato` è NULL.

**2. Query corretta**

~~~sql
SELECT coalesce(p.categoria, 'Senza categoria') AS categoria,
       sum(o.importo) AS totale,
       count(*)       AS ordini
FROM prod.vendite.ordini o
LEFT JOIN prod.vendite.prodotti_prezzi p
       ON o.id_prodotto = p.id_prodotto
      AND p.valido_a IS NULL                -- solo il prezzo corrente
      AND p.listino = 'standard'            -- filtro sulla destra dentro la ON
WHERE (o.stato <> 'annullato' OR o.stato IS NULL)
  AND o.data_ordine >= current_date() - INTERVAL 30 DAYS
GROUP BY ALL;
~~~

Per verificare che il join non moltiplichi le righe: la somma della colonna `ordini` deve coincidere con il numero di ordini filtrati, e `SELECT id_prodotto, count(*) FROM prod.vendite.prodotti_prezzi WHERE valido_a IS NULL AND listino = 'standard' GROUP BY 1 HAVING count(*) > 1` deve restituire zero righe.

**3. Prestazioni**

- Il filtro sui 30 giorni va nella **query** (o in un parametro), non solo come filtro sul risultato, così la scansione legge meno dati.
- Applicare il **liquid clustering** su `data_ordine` (o `CLUSTER BY AUTO` con Predictive Optimization) permette di saltare i file fuori intervallo.
- Se la query resta pesante e molti la aprono, una **materialized view** aggregata per giorno e categoria, aggiornata con una pianificazione, rende la dashboard istantanea.
