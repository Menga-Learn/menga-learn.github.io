Power Query registra ogni trasformazione come un **passaggio applicato**, scritto nel linguaggio **M**. L'obiettivo è arrivare a tabelle pulite, con tipi corretti e la forma giusta per il modello.

## Tipi di dati

Scegli il tipo più preciso e leggero:

- **Numero intero** per chiavi e quantità; **Numero decimale fisso** (valuta) per importi con al massimo 4 decimali; **Numero decimale** solo se servono più cifre.
- **Data** se l'ora non serve: separare data e ora riduce molto la cardinalità.
- **Testo** solo per descrizioni e codici alfanumerici.

> Il passaggio automatico *Tipo modificato* fa riferimento ai nomi delle colonne: se la sorgente rinomina una colonna, il refresh fallisce.

## Creare colonne

- **Colonna da esempi**: scrivi il risultato desiderato e Power Query deduce la formula.
- **Colonna condizionale**: regole *se... allora... altrimenti* senza codice.
- **Colonna personalizzata**: formula M libera.
- **Dividi colonna** per delimitatore o numero di caratteri; **Unisci colonne** per concatenare.

## Raggruppare e aggregare

*Raggruppa per* riduce le righe calcolando somme, conteggi, minimi e massimi per gruppo. È utile per **ridurre la granularità** (ad esempio dalle righe di scontrino al totale giornaliero per negozio).

## Pivot, unpivot e trasposizione

- **Unpivot** (*Trasforma colonne in righe*): trasforma colonne come `Gen`, `Feb`, `Mar` in due colonne `Mese` e `Valore`. È la trasformazione più frequente sui file Excel "a matrice".
- **Pivot**: l'operazione inversa, trasforma i valori di una colonna in nuove colonne.
- **Trasponi**: scambia righe e colonne dell'intera tabella.

> Preferisci **Unpivot altre colonne** selezionando le colonne fisse (ad esempio `Prodotto`): quando nel file arriva un nuovo mese, la query continua a funzionare.

```powerquery
= Table.UnpivotOtherColumns(Origine, {"Prodotto"}, "Mese", "Valore")
```

## Dati semistrutturati

JSON e XML arrivano come **record** e **liste** annidati. Si espandono con il pulsante a doppia freccia nell'intestazione: *Espandi* per i record (nuove colonne), *Espandi in nuove righe* per le liste. Un file JSON con un array di oggetti diventa una tabella con *Converti in tabella* e poi l'espansione delle colonne.

## Query folding

Quando la sorgente è un database, Power Query prova a tradurre i passaggi in una query nativa (SQL): è il **query folding**. Filtri, selezione di colonne e raggruppamenti eseguiti dalla sorgente sono molto più veloci. Con il tasto destro su un passaggio, *Visualizza query nativa* ti dice se il folding è ancora attivo. Metti i passaggi che lo interrompono (colonne indice, alcune colonne personalizzate) il più in basso possibile.
