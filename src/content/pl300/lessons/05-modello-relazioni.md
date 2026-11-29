Il modello semantico è il cuore di Power BI: se è progettato bene, le misure sono semplici e i report veloci. Il riferimento è sempre lo **schema a stella**: una o più tabelle dei fatti al centro, le dimensioni intorno.

## Proprietà di tabelle e colonne

Nella vista **Modello** (o nel riquadro Proprietà) configura:

- **Nome e descrizione**: nomi comprensibili per chi costruisce i report; la descrizione compare come suggerimento.
- **Nascosto**: nascondi chiavi esterne e colonne tecniche. Una colonna nascosta resta nel modello e occupa memoria.
- **Formato** (valuta, percentuale, separatore delle migliaia) e **Riepilogo predefinito** (Somma, Nessuno...): per un anno o un codice imposta *Non riepilogare*.
- **Categoria dati**: Città, Paese, Latitudine, URL web, URL immagine. Aiuta le mappe e mostra le immagini nelle tabelle.
- **Ordina per colonna**: ordina `NomeMese` in base a `NumeroMese`, altrimenti i mesi escono in ordine alfabetico.
- **Cartelle di visualizzazione** per raggruppare le misure.

## Cardinalità e direzione del filtro

- **Uno-a-molti (1:*)**: la dimensione filtra i fatti. È il caso normale.
- **Uno-a-uno (1:1)**: spesso è il segnale che due tabelle andrebbero unite.
- **Molti-a-molti (*:*)**: ad esempio un budget per *categoria* collegato a una dimensione Prodotto a granularità più fine. Va usata con consapevolezza.

La **direzione del filtro incrociato** può essere *singola* (dal lato uno al lato molti) o *entrambe*. Il filtro bidirezionale può rendere il modello ambiguo e più lento: preferisci la direzione singola e attiva quella doppia solo nelle misure che ne hanno bisogno, con `CROSSFILTER`.

## Dimensioni con ruoli multipli

La tabella Vendite ha `DataOrdine` e `DataSpedizione`, entrambe collegabili alla tabella Data. Tra due tabelle può esserci **una sola relazione attiva**; l'altra resta **inattiva** (linea tratteggiata) e si usa in una misura:

```dax
Vendite per spedizione =
CALCULATE ( [Vendite], USERELATIONSHIP ( Vendite[DataSpedizione], 'Data'[Data] ) )
```

In alternativa crei **due tabelle data** distinte ("Data ordine" e "Data spedizione"): gli utenti filtrano entrambe con slicer diversi, senza misure speciali.

## Errori frequenti

- Relazione impossibile da creare 1:* perché la colonna della dimensione ha **duplicati** o valori vuoti: correggi in Power Query.
- Valori della tabella dei fatti senza corrispondenza nella dimensione: nei visual compaiono sotto una voce **(Vuoto)**.
- Due percorsi di filtro possibili tra due tabelle: Power BI disattiva una relazione per evitare l'**ambiguità**.
