## Scenario

Una catena di negozi sportivi avvia un progetto dati su Databricks. Il responsabile ti elenca le esigenze e ti chiede quale componente della piattaforma usare per ciascuna:

1. un unico posto dove decidere chi può leggere quali tabelle e vedere da dove arrivano i dati di ogni report;
2. tabelle su cui poter annullare un caricamento sbagliato tornando alla versione precedente;
3. un database per l'app dei commessi, che aggiorna la giacenza di un singolo articolo a ogni vendita;
4. un assistente per i clienti che risponde usando i manuali dei prodotti (agente AI);
5. dati meteo storici e previsioni da un fornitore esterno, senza costruire pipeline;
6. la definizione ufficiale del "margine lordo", uguale in tutte le dashboard;
7. query SQL e dashboard per il reparto commerciale.

## Consegna

Per ogni punto indica il componente e spiega in una riga perché.

<!-- SOLUZIONE -->

| # | Componente | Perché |
|---|---|---|
| 1 | **Unity Catalog** | Governance centralizzata: permessi, lineage (anche a livello di colonna) e audit |
| 2 | **Delta Lake** | Il transaction log conserva le versioni: `DESCRIBE HISTORY` e `RESTORE TABLE ... TO VERSION AS OF` |
| 3 | **Lakebase** | Carico **OLTP** (molte scritture di singole righe a bassa latenza): serve un database transazionale Postgres gestito, non una tabella analitica |
| 4 | **Mosaic AI** | Strumenti per costruire, servire e valutare agenti e modelli (con vector search sui manuali) |
| 5 | **Databricks Marketplace** | Prodotti di dati di terze parti condivisi via Delta Sharing, che compaiono come catalog senza ETL |
| 6 | **Metric view** in Unity Catalog | Dimensioni e misure definite una volta e riusate da dashboard, Genie e query con `MEASURE()` |
| 7 | **Databricks SQL** | SQL editor, SQL warehouse e dashboard AI/BI |

**Errore tipico**: rispondere "Delta Lake" al punto 3. Delta è ottimo per l'analisi, ma non è pensato per migliaia di aggiornamenti di singole righe al secondo da un'applicazione.
