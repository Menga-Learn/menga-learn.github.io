## Scenario

La tabella `prod.crm.clienti_raw` ha queste colonne: `id_cliente`, `nome`, `email`, `paese`, `eta` (stringa), `aggiornato_il` (timestamp). Un controllo mostra che:

- alcune righe hanno `id_cliente` NULL;
- lo stesso cliente compare più volte, con aggiornamenti successivi;
- `paese` contiene a volte stringhe vuote o spazi;
- `eta` contiene valori non numerici come `"n.d."`;
- le email sono scritte con maiuscole e minuscole miste.

## Consegna

Scrivi in SQL:

1. una query che conta i problemi (id nulli, duplicati, paesi vuoti, età non numeriche);
2. la creazione della tabella `prod.crm.clienti` pulita: senza id nulli, una sola riga per cliente (la più recente), paese mancante = `'Sconosciuto'`, `eta` intera (NULL se non valida) ed email in minuscolo.

<!-- SOLUZIONE -->

~~~sql
-- 1. profilo dei problemi
SELECT
  count_if(id_cliente IS NULL)                               AS id_nulli,
  count(id_cliente) - count(DISTINCT id_cliente)             AS duplicati,
  count_if(paese IS NULL OR trim(paese) = '')                AS paesi_vuoti,
  count_if(eta IS NOT NULL AND try_cast(eta AS INT) IS NULL) AS eta_non_valide
FROM prod.crm.clienti_raw;

-- 2. tabella pulita
CREATE OR REPLACE TABLE prod.crm.clienti AS
SELECT
  id_cliente,
  initcap(trim(nome))                               AS nome,
  lower(trim(email))                                AS email,
  coalesce(nullif(trim(paese), ''), 'Sconosciuto')  AS paese,
  try_cast(eta AS INT)                              AS eta,
  aggiornato_il
FROM prod.crm.clienti_raw
WHERE id_cliente IS NOT NULL
QUALIFY row_number() OVER (PARTITION BY id_cliente ORDER BY aggiornato_il DESC) = 1;
~~~

**Note**

- `try_cast` restituisce NULL invece di far fallire tutta la query su `"n.d."`.
- `nullif(trim(paese), '')` trasforma vuoti e spazi in NULL, così `coalesce` li sostituisce.
- `QUALIFY` filtra sul risultato della funzione finestra senza una sottoquery.
- Creare una tabella nuova lascia intatta quella grezza; in alternativa `DELETE`/`UPDATE` sull'originale, recuperabili con `RESTORE` se serve.
