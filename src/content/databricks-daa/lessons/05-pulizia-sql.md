Anche se la pulizia "pesante" la fanno le pipeline, un analista deve saper correggere una tabella di Unity Catalog con **SQL**: rimuovere righe non valide e gestire i valori mancanti.

## Trovare i problemi

~~~sql
SELECT
  count(*)                                   AS righe,
  count(*) - count(email)                    AS email_nulle,
  count_if(importo < 0)                      AS importi_negativi,
  count(*) - count(DISTINCT id_ordine)       AS duplicati
FROM prod.vendite.ordini;
~~~

Ricorda: `count(colonna)` **ignora i NULL**, `count(*)` conta tutte le righe.

## Rimuovere i dati non validi

~~~sql
DELETE FROM prod.vendite.ordini
WHERE importo < 0 OR id_ordine IS NULL;
~~~

Per creare una versione pulita senza toccare l'originale:

~~~sql
CREATE OR REPLACE TABLE prod.analisi.ordini_puliti AS
SELECT * EXCEPT (rn)
FROM (
  SELECT *, row_number() OVER (PARTITION BY id_ordine ORDER BY aggiornato_il DESC) AS rn
  FROM prod.vendite.ordini
  WHERE importo >= 0
)
WHERE rn = 1;   -- tiene solo la versione più recente di ogni ordine
~~~

Più compatto, con `QUALIFY`: `... QUALIFY row_number() OVER (...) = 1`.

## Gestire i valori mancanti

| Funzione | Effetto |
|---|---|
| `coalesce(a, b, 'n/d')` | Primo valore non nullo |
| `nvl(a, 0)` / `ifnull(a, 0)` | Sostituisce il NULL con un valore |
| `nullif(a, '')` | Trasforma una stringa vuota in NULL |
| `try_cast(x AS INT)` | Restituisce NULL invece di un errore se la conversione fallisce |
| `trim()`, `lower()`, `initcap()` | Normalizzano il testo |

~~~sql
UPDATE prod.vendite.clienti
SET paese = coalesce(nullif(trim(paese), ''), 'Sconosciuto');
~~~

## Attenzione ai NULL nei filtri

`WHERE paese <> 'IT'` **esclude** anche le righe con `paese` NULL, perché il confronto con NULL dà NULL (non vero). Se vuoi includerle: `WHERE paese <> 'IT' OR paese IS NULL`, oppure `WHERE NOT (paese <=> 'IT')` con l'operatore *null-safe* `<=>`.

> Ogni `DELETE` o `UPDATE` crea una nuova versione Delta: se sbagli, `RESTORE TABLE ... TO VERSION AS OF n` riporta la tabella indietro.
