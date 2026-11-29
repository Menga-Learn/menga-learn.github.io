Quasi ogni analisi confronta periodi: mese su mese, anno su anno, progressivo da inizio anno. Per farlo bene serve una **tabella data** dedicata.

## Perché una tabella data comune

- Le funzioni di **time intelligence** (`TOTALYTD`, `SAMEPERIODLASTYEAR`, `DATEADD`) richiedono una colonna data **continua**, senza buchi, che copra anni interi.
- Una sola tabella data filtra **tutte** le tabelle dei fatti (vendite, budget, resi), così uno slicer sull'anno agisce su tutto il report.
- Ti permette di aggiungere colonne utili: anno fiscale, trimestre, settimana, festivo sì/no.

Dopo averla creata, **contrassegnala come tabella data** (*Strumenti tabella › Segna come tabella data*) indicando la colonna data. A quel punto conviene disattivare l'opzione *Data/ora automatica* nelle impostazioni del file, che crea una tabella nascosta per ogni colonna data e appesantisce il modello.

## Crearla con DAX

```dax
Data =
ADDCOLUMNS (
    CALENDAR ( DATE ( 2022, 1, 1 ), DATE ( 2026, 12, 31 ) ),
    "Anno", YEAR ( [Date] ),
    "NumeroMese", MONTH ( [Date] ),
    "Mese", FORMAT ( [Date], "mmm" ),
    "Trimestre", "T" & QUARTER ( [Date] )
)
```

`CALENDARAUTO()` genera automaticamente l'intervallo a partire da tutte le date del modello, per anni interi. La tabella data si può creare anche in Power Query (con `List.Dates`) o leggere da un warehouse aziendale: è la soluzione migliore quando l'azienda ha già un calendario condiviso.

## Colonna calcolata, misura o tabella calcolata?

| | Quando si calcola | Dove vive | Usala per |
| --- | --- | --- | --- |
| **Colonna calcolata** | Al refresh, riga per riga | Nella tabella, occupa memoria | Valori da usare in slicer, assi o filtri (es. fascia d'età) |
| **Misura** | Al momento della query, nel contesto del visual | Nessun dato salvato | Aggregazioni che cambiano con i filtri (es. margine %) |
| **Tabella calcolata** | Al refresh | Nuova tabella in memoria | Tabelle data, dimensioni con ruoli multipli, tabelle di appoggio |

> Regola d'oro: se il valore deve **reagire ai filtri**, è una misura. Se ti serve **per filtrare o raggruppare**, è una colonna. E se puoi, calcola le colonne a monte, in Power Query o nella sorgente: si comprimono meglio.

Una colonna calcolata può leggere colonne di una tabella collegata con `RELATED` (dal lato molti verso il lato uno) e `RELATEDTABLE` (in senso opposto).
