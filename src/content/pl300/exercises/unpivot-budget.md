## Scenario

Il controllo di gestione ti manda ogni mese il file `Budget.xlsx`, con un foglio fatto così:

| Negozio | Categoria | Gen | Feb | Mar | ... |
| --- | --- | --- | --- | --- | --- |
| Milano Centro | Scarpe | 12000 | 11500 | 13000 | ... |
| Milano Centro | Borse | 8000 |  | 8200 | ... |
| ROMA EUR  | Scarpe | 9500 | 9700 | n.d. | ... |

Problemi noti: i nomi dei negozi hanno maiuscole e spazi incoerenti, alcune celle sono vuote o contengono "n.d.", e ogni mese viene aggiunta una nuova colonna.

## Consegna

Scrivi in **M** (Power Query) i passaggi per ottenere una tabella con le colonne `Negozio`, `Categoria`, `Mese`, `Budget` (numero decimale fisso), pronta per il modello e che continui a funzionare quando arriva un nuovo mese.

<!-- SOLUZIONE -->

~~~powerquery
let
    Origine = Excel.Workbook(File.Contents(PercorsoBudget), null, true),
    Foglio = Origine{[Item = "Budget", Kind = "Sheet"]}[Data],
    Intestazioni = Table.PromoteHeaders(Foglio, [PromoteAllScalars = true]),
    // 1. Pulizia dei nomi dei negozi
    NegozioPulito = Table.TransformColumns(
        Intestazioni,
        {{"Negozio", each Text.Proper(Text.Trim(_)), type text}}
    ),
    // 2. Unpivot di tutte le colonne tranne quelle fisse: i nuovi mesi entrano da soli
    Unpivot = Table.UnpivotOtherColumns(NegozioPulito, {"Negozio", "Categoria"}, "Mese", "Budget"),
    // 3. Conversione sicura: "n.d." diventa null invece di un errore
    Numerico = Table.TransformColumns(
        Unpivot,
        {{"Budget", each try Number.From(_) otherwise null, Currency.Type}}
    ),
    // 4. Scarta le righe senza budget
    SenzaNull = Table.SelectRows(Numerico, each [Budget] <> null)
in
    SenzaNull
~~~

Punti chiave:

- **`Table.UnpivotOtherColumns`** (cioè *Unpivot altre colonne*) indica solo le colonne fisse: le colonne dei mesi futuri vengono trasformate in righe senza toccare la query. Con *Unpivot solo le colonne selezionate* la query si fermerebbe ai mesi presenti oggi.
- `Text.Trim` + `Text.Proper` uniformano "ROMA EUR " e "Roma Eur" in un solo valore.
- Le celle vuote di Excel arrivano già come `null` e l'unpivot le scarta automaticamente; "n.d." invece genererebbe un errore di conversione, gestito con `try ... otherwise`.
- Il percorso del file è un **parametro** (`PercorsoBudget`), così si può cambiare senza modificare la query.
- Per collegare il budget al calendario, nel modello conviene trasformare `Mese` in una data (il primo giorno del mese) oppure collegarlo a una colonna mese della tabella data.
