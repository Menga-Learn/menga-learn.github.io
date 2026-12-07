## Scenario

Una compagnia assicurativa ha appena nominato un Chief Data Officer, che ha raccolto queste attività dai vari reparti:

1. Definire le regole di matching per unire i clienti duplicati tra il sistema polizze e il CRM.
2. Stabilire per quanti anni conservare le perizie dei sinistri.
3. Scrivere la definizione approvata di "cliente attivo".
4. Pianificare i backup del database dei sinistri con un RPO di 15 minuti.
5. Mascherare i codici fiscali nei database di test.
6. Disegnare lo schema a stella per l'analisi dei premi.
7. Misurare la percentuale di polizze senza data di scadenza.
8. Documentare il lignaggio del KPI "rapporto sinistri/premi".
9. Valutare il livello di maturità del data management rispetto a un modello a 5 livelli.

## Consegna

Assegna ogni attività all'area di conoscenza del DMBOK più adatta e indica quale ruolo la guida.

<!-- SOLUZIONE -->

| # | Area di conoscenza | Ruolo guida |
| --- | --- | --- |
| 1 | **Reference & Master Data** (risoluzione delle entità) | Data steward del dominio Cliente, con il team MDM |
| 2 | **Document & Content Management** (retention schedule) | Records manager, con legale e compliance |
| 3 | **Data Governance** (glossario di business) / Metadata | Business data steward, approvazione del council |
| 4 | **Data Storage & Operations** | Production DBA |
| 5 | **Data Security** (mascheramento statico) | Responsabile sicurezza dei dati e DBA |
| 6 | **Data Warehousing & BI** / Data Modeling | Architetto BI e data modeler |
| 7 | **Data Quality** (dimensione completezza) | Analista della qualità con lo steward |
| 8 | **Metadata Management** (lignaggio) | Metadata specialist |
| 9 | **Data Management Process** (DMMA) | CDO o Data Governance Office |

Nota: la governance attraversa tutte le aree. Le definizioni (punto 3) sono metadati di business prodotti dalla governance e conservati nel glossario.
