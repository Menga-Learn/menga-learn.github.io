**Catalog Explorer** è l'interfaccia per esplorare e governare gli oggetti di Unity Catalog. All'esame devi riconoscere i tipi di oggetto e le informazioni che mostra.

## La gerarchia

~~~
metastore (uno per regione)
└── catalog          es. prod
    └── schema       es. vendite
        ├── tabelle  (gestite, esterne, foreign, streaming table)
        ├── viste    (viste, materialized view, metric view)
        ├── volumi   (file non tabellari)
        ├── funzioni
        └── modelli
~~~

Il riferimento completo è `catalog.schema.oggetto`, ad esempio `prod.vendite.ordini`.

## Tipi di tabella

| Tipo | Dove sono i dati | Cosa succede con `DROP TABLE` |
|---|---|---|
| **Gestita** (managed) | Nello storage gestito da Unity Catalog | Metadati **e** dati eliminati (recuperabile con `UNDROP` per un periodo limitato) |
| **Esterna** (external) | In un percorso cloud che indichi tu (`LOCATION`) | Solo i metadati vengono eliminati, i file restano |
| **Foreign** | In un sistema esterno letto con Lakehouse Federation | Nessun dato copiato in Databricks |

## Viste

- **Vista**: una query salvata, ricalcolata a ogni lettura.
- **Materialized view**: il risultato è precalcolato e aggiornato da Databricks.
- **Metric view**: definisce in modo centralizzato **dimensioni** e **misure** (es. "ricavo netto") così che dashboard, Genie e query le calcolino sempre allo stesso modo. Si interroga con `MEASURE()`:

~~~sql
SELECT regione, MEASURE(ricavo_netto) AS ricavo
FROM prod.metriche.vendite_mv
GROUP BY regione;
~~~

## Cosa mostra Catalog Explorer

Per ogni tabella trovi le schede **Overview** (colonne, commenti, tag), **Sample data**, **Details** (proprietario, tipo, posizione), **Permissions**, **History** (le versioni Delta), **Lineage** e **Insights** (chi la interroga e quanto spesso).

- Le **tabelle certificate** hanno un contrassegno che indica che sono affidabili e raccomandate; esiste anche il contrassegno di **deprecazione** per quelle da non usare più.
- Il **lineage** mostra le tabelle a monte e a valle fino al livello di **colonna**, insieme a notebook, job, query e dashboard che le leggono o scrivono. Viene raccolto automaticamente dalle query eseguite su Unity Catalog.

> Per le domande: "quale dashboard si rompe se cambio questa colonna?" → scheda **Lineage**; "chi è il proprietario?" → **Details**; "una definizione unica di KPI" → **metric view**.
