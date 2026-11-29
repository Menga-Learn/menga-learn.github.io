Le misure di **time intelligence** confrontano periodi diversi. Funzionano bene solo con una tabella data contrassegnata e collegata ai fatti (vedi la lezione sulla tabella data).

## Progressivi e confronti

```dax
Vendite YTD = TOTALYTD ( [Vendite], 'Data'[Data] )

Vendite anno precedente = CALCULATE ( [Vendite], SAMEPERIODLASTYEAR ( 'Data'[Data] ) )

Vendite mese precedente = CALCULATE ( [Vendite], DATEADD ( 'Data'[Data], -1, MONTH ) )

Vendite 3 mesi mobili =
CALCULATE (
    [Vendite],
    DATESINPERIOD ( 'Data'[Data], MAX ( 'Data'[Data] ), -3, MONTH )
)
```

- `TOTALYTD`, `TOTALQTD`, `TOTALMTD` calcolano i progressivi da inizio anno, trimestre, mese. Per un anno fiscale che termina il 30 giugno: `TOTALYTD ( [Vendite], 'Data'[Data], "30/6" )`.
- `SAMEPERIODLASTYEAR` sposta il periodo di un anno; `DATEADD` di un numero qualsiasi di giorni, mesi, trimestri o anni.
- `PARALLELPERIOD` restituisce il periodo **intero** precedente (tutto il trimestre), non lo stesso intervallo spostato.
- `DATESINPERIOD` e `DATESBETWEEN` costruiscono finestre mobili.

## Misure semi-additive

Alcuni valori **non si sommano nel tempo**: saldi di conto, giacenze di magazzino, numero di dipendenti. Sommarli su un mese darebbe la somma di 30 saldi giornalieri, un numero senza senso. Su clienti o prodotti invece si sommano normalmente: per questo si chiamano *semi*-additivi.

```dax
Giacenza = CALCULATE ( SUM ( Magazzino[Quantità] ), LASTDATE ( 'Data'[Data] ) )

Giacenza ultimo dato disponibile =
CALCULATE (
    SUM ( Magazzino[Quantità] ),
    LASTNONBLANK ( 'Data'[Data], CALCULATE ( SUM ( Magazzino[Quantità] ) ) )
)

Saldo di apertura del mese = OPENINGBALANCEMONTH ( SUM ( Conti[Saldo] ), 'Data'[Data] )
```

> `LASTDATE` prende l'ultima data del periodo **nella tabella data**: se quel giorno non c'è una rilevazione, il risultato è vuoto. `LASTNONBLANK` cerca invece l'ultima data con un valore.

## Misure rapide

Le **misure rapide** generano il DAX da un'interfaccia guidata: totale progressivo, variazione anno su anno, media mobile, media per categoria. Sono utili per partire velocemente e per **imparare**: apri la misura generata e leggi il codice. Richiedono comunque una tabella data corretta per i calcoli temporali.

## Gruppi di calcolo

Se servono le stesse varianti temporali per molte misure (Vendite, Margine, Ordini...), invece di scrivere `Vendite YTD`, `Margine YTD`, `Ordini YTD` crei un **gruppo di calcolo** con elementi che si applicano a qualsiasi misura:

```dax
-- elemento "YTD"
CALCULATE ( SELECTEDMEASURE (), DATESYTD ( 'Data'[Data] ) )
```

Il gruppo di calcolo compare come una tabella con una colonna da usare negli slicer o nelle colonne di una matrice. I gruppi di calcolo si creano dalla vista **Modello** di Power BI Desktop. Una volta creato un gruppo, le misure implicite non sono più disponibili.
