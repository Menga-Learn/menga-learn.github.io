**DAX** (Data Analysis Expressions) è il linguaggio delle misure. Per l'esame devi saper leggere e completare misure con aggregazioni, `CALCULATE`, iteratori e variabili.

## Misure implicite ed esplicite

Trascinare una colonna numerica in un visual crea una **misura implicita** (Somma, Media...). Le **misure esplicite** si scrivono in DAX: sono riutilizzabili, hanno un nome chiaro e un formato, e funzionano con i gruppi di calcolo e con Analizza in Excel.

```dax
Vendite = SUM ( Vendite[Importo] )
Ordini = DISTINCTCOUNT ( Vendite[IdOrdine] )
Prezzo medio = DIVIDE ( [Vendite], SUM ( Vendite[Quantità] ) )
```

Usa sempre **`DIVIDE`** al posto di `/`: gestisce la divisione per zero restituendo un valore vuoto (o un'alternativa che indichi tu).

## Aggregatori e iteratori

- `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `COUNTROWS`, `DISTINCTCOUNT` aggregano una colonna.
- Gli **iteratori** (`SUMX`, `AVERAGEX`, `MAXX`...) valutano un'espressione **riga per riga** e poi aggregano:

```dax
Ricavo = SUMX ( Vendite, Vendite[Quantità] * Vendite[PrezzoUnitario] )
```

## Contesto di filtro e CALCULATE

Ogni cella di un visual ha un **contesto di filtro**: i filtri dati da righe, colonne, slicer e filtri del report. `CALCULATE` valuta un'espressione **modificando** quel contesto.

```dax
Vendite Italia = CALCULATE ( [Vendite], Cliente[Paese] = "Italia" )

Vendite tutte le categorie = CALCULATE ( [Vendite], ALL ( Prodotto[Categoria] ) )

% sul totale categorie = DIVIDE ( [Vendite], [Vendite tutte le categorie] )
```

- Un filtro come `Cliente[Paese] = "Italia"` **sostituisce** l'eventuale filtro esistente su quella colonna.
- `ALL` rimuove i filtri; `ALLSELECTED` rimuove quelli del visual ma mantiene quelli esterni (slicer): utile per le percentuali "sul totale visibile".
- `KEEPFILTERS` interseca il nuovo filtro con quello esistente invece di sostituirlo.
- `FILTER` restituisce una tabella filtrata ed è necessario per condizioni su misure: `FILTER ( Cliente, [Vendite] > 10000 )`.

## Variabili

```dax
Crescita % =
VAR Attuale = [Vendite]
VAR Precedente = [Vendite anno precedente]
RETURN DIVIDE ( Attuale - Precedente, Precedente )
```

Le variabili rendono il codice leggibile, evitano di calcolare due volte la stessa espressione e vengono valutate **una sola volta**, nel contesto in cui sono definite.

## Funzioni statistiche di base

`AVERAGE`, `MEDIAN`, `STDEV.P` / `STDEV.S`, `PERCENTILE.INC`, `MIN`/`MAX`, `RANKX`. Ad esempio:

```dax
Classifica prodotto = RANKX ( ALL ( Prodotto[Nome] ), [Vendite] )
```

`ALL` serve a classificare il prodotto rispetto a **tutti** i prodotti, non solo a sé stesso nel contesto della riga.
