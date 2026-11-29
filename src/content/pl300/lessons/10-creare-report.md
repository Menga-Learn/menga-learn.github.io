Un buon report risponde a una domanda precisa con il visual più semplice possibile. Per l'esame devi saper scegliere il visual giusto e configurarlo.

## Scegliere il visual

| Domanda | Visual consigliato |
| --- | --- |
| Confronto tra categorie | Istogramma o grafico a barre |
| Andamento nel tempo | Grafico a linee (o ad aree) |
| Composizione di un totale | Barre in pila, treemap; torta o anello solo con poche fette |
| Contributo di aumenti e diminuzioni | **Cascata** (waterfall) |
| Fasi di un processo | **Imbuto** (funnel) |
| Relazione tra due misure | **Grafico a dispersione** |
| Un solo numero importante | **Scheda** (card) o KPI |
| Valore rispetto a un obiettivo | **KPI** o misuratore (gauge) |
| Dettaglio con righe e colonne | Tabella o **matrice** (con subtotali e drill-down) |
| Dati geografici | Mappa, mappa colorata (choropleth) o Azure Maps |

## Formattazione e temi

- Il **tema** del report (*Visualizza › Temi*) imposta colori, caratteri e stili di tutti i visual. Puoi personalizzarlo e salvarlo come file **JSON** da riusare in altri report.
- La **formattazione condizionale** colora sfondo, carattere o icone in base a una regola, a una scala di colori o al valore di una misura (*Valore campo*). Con *Valore campo* una misura DAX può restituire direttamente un colore come `"#c0392b"`.
- Le **barre dei dati** nelle tabelle e matrici mostrano a colpo d'occhio la grandezza dei valori.

## Filtri e slicer

- I filtri hanno tre livelli: **visual**, **pagina**, **tutte le pagine** (report). C'è anche il filtro di drill-through.
- Gli **slicer** sono filtri visibili sulla pagina: elenco, menu a discesa, intervallo di date, pulsanti.
- Puoi **bloccare** o **nascondere** i filtri nel riquadro Filtri per evitare che gli utenti li modifichino o li vedano.

## Pagine del report

Nel riquadro Formato della pagina imposti dimensioni (16:9, lettera, personalizzata), sfondo, sfondo dell'area, e il tipo di pagina: normale, **descrizione comando** (tooltip) o **drill-through**.

## Analizza in Excel e report impaginati

- **Analizza in Excel** crea una tabella pivot collegata dal vivo al modello semantico pubblicato. Gli utenti usano le misure del modello senza esportare i dati. Richiede il permesso **Build** sul modello e funziona solo con misure esplicite.
- I **report impaginati** (Power BI Report Builder, file `.rdl`) sono pensati per la **stampa** e l'esportazione: fatture, estratti conto, elenchi di molte pagine con intestazioni ripetute. Scegli un report impaginato quando serve un layout preciso al pixel o una tabella che si estende su tante pagine.

## Calcoli visivi

I **calcoli visivi** sono calcoli DAX definiti **dentro un singolo visual**, che lavorano sui dati già presenti nella sua griglia. Sono più semplici delle misure per totali progressivi, medie mobili, confronti con la riga precedente:

```dax
Progressivo = RUNNINGSUM ( [Vendite] )
Variazione = [Vendite] - PREVIOUS ( [Vendite] )
```

Non vengono salvati nel modello: valgono solo per quel visual. Se lo stesso calcolo serve in più visual, crea una misura.
