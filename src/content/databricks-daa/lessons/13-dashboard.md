Le **dashboard AI/BI** (già *Lakeview*) sono lo strumento di reportistica di Databricks SQL. Una dashboard ha due parti: i **dati** e la **tela** (canvas).

## La struttura di una dashboard

- **Dataset**: nella scheda *Data* definisci uno o più dataset, ognuno è una **tabella** o una **query SQL** di Unity Catalog. Più widget possono usare lo stesso dataset, e una dashboard può avere **più dataset**.
- **Pagine**: una dashboard può avere **più pagine** (schede), per esempio "Sintesi", "Dettaglio regioni", "Prodotti".
- **Widget**: sulla tela aggiungi
  - **visualizzazioni** (barre, linee, aree, torta, dispersione, mappa, contatore, tabella, tabella pivot, istogramma, heatmap, combo, funnel...);
  - **testo** in Markdown (titoli, note, link) e **immagini** (per esempio il logo);
  - **filtri** (menu a tendina, intervallo di date, slider, testo).
- Con l'AI puoi creare un grafico descrivendolo ("ricavi per mese divisi per canale"), e la dashboard può avere un **Genie** associato per fare domande sui suoi dati.

Una dashboard si lavora in **bozza** (draft) e poi si **pubblica**: chi la vede usa la versione pubblicata.

## Visualizzazioni nel SQL editor e nei notebook

Nel **SQL editor**, sotto i risultati, il pulsante **+** aggiunge una visualizzazione al risultato della query. Nei **notebook**, il risultato di una cella SQL o di `display(df)` ha lo stesso pulsante. Sono utili per esplorare; per condividere con altri si usa la dashboard.

## Scegliere il grafico giusto

| Vuoi mostrare | Grafico consigliato |
|---|---|
| Andamento nel tempo | **Linee** (o aree) |
| Confronto tra categorie | **Barre** (orizzontali se le etichette sono lunghe) |
| Composizione di un totale con poche parti | **Barre in pila**; la **torta** solo con 2-5 fette |
| Relazione tra due misure | **Dispersione** (scatter) |
| Distribuzione di una misura | **Istogramma** o box plot |
| Un singolo KPI rispetto a un obiettivo | **Contatore** (counter) con confronto |
| Valori geografici | **Mappa** (coropletica o a punti) |
| Incrocio di due dimensioni | **Heatmap** o **tabella pivot** |
| Passaggi di un processo con perdite | **Funnel** |
| Valori precisi da consultare | **Tabella** |

Regole pratiche: un messaggio per grafico, asse delle barre che parte da zero, pochi colori con significato, titoli che dicono la conclusione ("Le vendite online crescono del 12%").
