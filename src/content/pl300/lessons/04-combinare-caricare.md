Le tabelle che arrivano dalle sorgenti raramente hanno già la forma di uno **schema a stella**. In Power Query le combini, crei fatti e dimensioni e decidi cosa caricare nel modello.

## Merge e append

- **Unisci query (merge)**: affianca colonne di due tabelle in base a una chiave, come un *join* SQL. I tipi di join disponibili: *esterno sinistro*, *esterno destro*, *esterno completo*, *interno*, *anti sinistro*, *anti destro*.
- **Accoda query (append)**: impila le righe di due o più tabelle con le stesse colonne, come `UNION ALL`.

> Per trovare le vendite con un codice prodotto che non esiste in anagrafica usa un **anti sinistro**: restituisce le righe di sinistra senza corrispondenza.

Il merge supporta anche la **corrispondenza fuzzy**, utile per nomi scritti in modo leggermente diverso ("Rossi S.p.A." e "Rossi SpA"), con una soglia di somiglianza configurabile.

## Riferimento o duplicato?

- **Duplica** copia tutti i passaggi in una nuova query indipendente: se modifichi l'originale, la copia non cambia.
- **Riferimento** crea una query che parte dal **risultato** di un'altra: le modifiche alla query di base si propagano.

Usa il **riferimento** quando da una stessa tabella grezza vuoi derivare più tabelle (ad esempio dal foglio Ordini ricavi la dimensione Cliente e la tabella dei fatti Vendite). Usa il **duplicato** quando vuoi partire dagli stessi passaggi ma poi divergere completamente.

## Fatti e dimensioni

- La **tabella dei fatti** contiene eventi misurabili (righe d'ordine, movimenti) con chiavi e valori numerici.
- Le **dimensioni** descrivono il contesto (cliente, prodotto, data) con una riga per elemento e una **chiave univoca**.

Per costruire una dimensione da una tabella piatta: crea un riferimento, tieni solo le colonne descrittive, *Rimuovi duplicati* sulla chiave. Se la sorgente non ha una chiave adatta, aggiungi una **colonna indice** e riportala nei fatti con un merge.

## Chiavi per le relazioni

Una buona chiave è **univoca** nella dimensione, **non null**, possibilmente **intera**. Se l'univocità dipende da due colonne (Negozio + Prodotto), combinale in una sola colonna, perché le relazioni di Power BI usano una sola colonna per lato.

## Configurare il caricamento

Con il tasto destro su una query:

- **Abilita caricamento** disattivato: la query resta in Power Query (utile per tabelle di appoggio usate solo in merge) ma non occupa spazio nel modello.
- **Includi nell'aggiornamento del report** disattivato: la tabella viene caricata una volta e non si aggiorna, ad esempio per dati storici statici.

> Disabilitare il caricamento delle query intermedie è una delle ottimizzazioni più semplici: meno tabelle, modello più piccolo, meno confusione per chi crea i report.
