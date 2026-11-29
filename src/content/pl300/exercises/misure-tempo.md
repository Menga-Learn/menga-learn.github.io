## Scenario

Il modello ha la tabella `Vendite` (con `Importo`), la tabella `Data` contrassegnata come tabella data e collegata a `Vendite[DataOrdine]`, e la tabella `Magazzino` con una riga per prodotto e giorno (`Data`, `IdProdotto`, `Quantità`) che contiene la giacenza a fine giornata. L'anno fiscale termina il **30 giugno**.

## Consegna

Scrivi le misure DAX:

1. `Vendite` (somma degli importi).
2. `Vendite YTD fiscale` (progressivo da inizio anno fiscale).
3. `Vendite AP` (stesso periodo dell'anno precedente) e `Crescita %` (rispetto all'anno precedente, senza errori di divisione per zero).
4. `Giacenza` che, a livello di mese o anno, mostri la giacenza dell'**ultimo giorno disponibile** del periodo, non la somma dei giorni.

<!-- SOLUZIONE -->

~~~dax
Vendite = SUM ( Vendite[Importo] )

Vendite YTD fiscale = TOTALYTD ( [Vendite], 'Data'[Data], "30/6" )

Vendite AP = CALCULATE ( [Vendite], SAMEPERIODLASTYEAR ( 'Data'[Data] ) )

Crescita % =
VAR Attuale = [Vendite]
VAR Precedente = [Vendite AP]
RETURN
    DIVIDE ( Attuale - Precedente, Precedente )

Giacenza =
VAR UltimaData =
    CALCULATE ( MAX ( Magazzino[Data] ) )
RETURN
    CALCULATE ( SUM ( Magazzino[Quantità] ), 'Data'[Data] = UltimaData )
~~~

Note:

- Il terzo argomento di `TOTALYTD` indica la **data di fine anno**: `"30/6"` (o `"06-30"`) per un anno fiscale luglio–giugno.
- `DIVIDE` restituisce un valore vuoto quando l'anno precedente non ha vendite, invece di un errore o di infinito.
- Le variabili evitano di calcolare due volte `[Vendite AP]`.
- La giacenza è **semi-additiva**: si somma tra prodotti ma non nel tempo. `MAX ( Magazzino[Data] )` trova l'ultimo giorno con dati nel periodo filtrato (attenzione: se la relazione tra `Data` e `Magazzino` esiste, il filtro del mese si propaga). In alternativa: `CALCULATE ( SUM ( Magazzino[Quantità] ), LASTNONBLANK ( 'Data'[Data], CALCULATE ( SUM ( Magazzino[Quantità] ) ) ) )`.
- Con `LASTDATE ( 'Data'[Data] )` il mese corrente risulterebbe vuoto se l'ultimo giorno del mese non è ancora arrivato.
