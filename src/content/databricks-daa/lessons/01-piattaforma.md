La **Data Intelligence Platform** di Databricks riunisce in un unico ambiente dati, analisi e intelligenza artificiale. Per l'esame da Data Analyst non serve saper configurare tutto, ma bisogna sapere **a cosa serve ogni componente** e riconoscerlo dalla descrizione.

## I componenti principali

| Componente | A cosa serve | Cosa ricordare |
|---|---|---|
| **Delta Lake** | Formato di tabella aperto su file Parquet con un *transaction log* | Transazioni ACID, schema enforcement, time travel, `MERGE` |
| **Unity Catalog** | Governance unificata di dati e asset AI | Permessi, lineage, audit, tag, nome a tre livelli `catalog.schema.oggetto` |
| **Databricks SQL** | Il "data warehouse" della piattaforma | SQL editor, SQL warehouse, dashboard AI/BI, alert, Genie |
| **Lakeflow** | Ingestione, pipeline e orchestrazione | Lakeflow Connect (connettori), Spark Declarative Pipelines, Lakeflow Jobs |
| **Mosaic AI** | Costruire, servire e valutare modelli e agenti AI | Model serving, vector search, valutazione degli agenti |
| **Lakebase** | Database **transazionale** (OLTP) gestito, compatibile con Postgres | Per le applicazioni che leggono e scrivono singole righe a bassa latenza |

## Il ruolo dell'analista

L'analista lavora soprattutto con **Databricks SQL**:

- scrive e prova le query nel **SQL editor** (o in un notebook), aiutato da **Genie Code** (l'assistente AI, già Databricks Assistant);
- esegue le query su un **SQL warehouse**;
- presenta i risultati in **dashboard AI/BI**, imposta **alert** e prepara **Genie space** per chi vuole fare domande in linguaggio naturale.

Le tabelle che usa sono di solito nello strato **gold** dell'architettura medallion (bronze grezzo → silver pulito → gold pronto per il consumo), preparate dai data engineer con Lakeflow.

## OLAP e OLTP

Una domanda tipica chiede di distinguere i carichi. Le query analitiche che leggono milioni di righe e aggregano (**OLAP**) vanno su Delta Lake con un SQL warehouse. Un'applicazione che aggiorna lo stato di un singolo ordine molte volte al secondo (**OLTP**) è il caso d'uso di **Lakebase**.

> Per le domande: "governance, permessi, lineage" → Unity Catalog; "ACID e time travel" → Delta Lake; "agenti e modelli" → Mosaic AI; "Postgres gestito per applicazioni" → Lakebase; "query e dashboard" → Databricks SQL.
