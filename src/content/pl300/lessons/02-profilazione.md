Prima di trasformare i dati conviene **guardarli**: la profilazione ti dice quanti valori sono vuoti, quali sono errati e come sono distribuiti.

## Gli strumenti di profilazione di Power Query

Nel menu **Visualizza** dell'editor di Power Query trovi tre opzioni:

- **Qualità colonna**: percentuale di valori *validi*, *errore* e *vuoti*.
- **Distribuzione colonna**: numero di valori **distinti** e **univoci** e un piccolo istogramma.
- **Profilo colonna**: statistiche complete (min, max, media, deviazione standard, conteggio null) e distribuzione dei valori della colonna selezionata.

> Per impostazione predefinita la profilazione usa **le prime 1000 righe**. Per analizzare tutta la tabella, clicca sulla barra di stato in basso e scegli *Profilazione colonne basata sull'intero set di dati*.

**Distinti** e **univoci** non sono la stessa cosa: in `A, A, B, C` ci sono 3 valori distinti (A, B, C) ma solo 2 univoci (B e C compaiono una volta sola). Una colonna candidata a chiave deve avere *distinti = univoci = numero di righe*.

## Problemi di qualità e come risolverli

| Problema | Soluzione in Power Query |
| --- | --- |
| Spazi iniziali o finali | *Trasforma › Formato › Taglia* |
| Maiuscole e minuscole diverse ("milano", "Milano") | *Formato › Maiuscole iniziali* |
| Caratteri non stampabili | *Formato › Pulisci* |
| Valori sbagliati o sinonimi ("MI", "Milano") | *Sostituisci valori* o una tabella di mapping con merge |
| Valori null | *Sostituisci valori* (null → 0 o "Sconosciuto"), *Rimuovi righe vuote*, *Riempi in basso* |
| Duplicati | *Rimuovi duplicati* sulla colonna chiave |

> Attenzione: Power Query distingue maiuscole e minuscole, mentre il modello (VertiPaq) no. "Milano" e "MILANO" sono due valori in Power Query ma uno solo nel modello: una colonna chiave può superare *Rimuovi duplicati* e poi fallire come lato "uno" di una relazione.

## Errori di importazione

Gli errori di cella nascono soprattutto da **conversioni di tipo** (il testo "n.d." in una colonna Numero decimale) o da formule. Puoi:

- *Rimuovi errori* per scartare le righe;
- *Sostituisci errori* con un valore predefinito;
- *Mantieni errori* per isolare e studiare le righe problematiche.

In M, `try ... otherwise` gestisce l'errore riga per riga:

```powerquery
= Table.AddColumn(Origine, "Importo", each try Number.From([ImportoTesto]) otherwise null, type number)
```

Se l'errore è nell'**origine** (file mancante, credenziali scadute, colonna rinominata), il messaggio compare al refresh: controlla *Impostazioni origine dati* e i passaggi che citano nomi di colonna fissi, come *Tipo modificato*.
