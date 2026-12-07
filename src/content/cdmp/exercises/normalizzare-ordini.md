## Scenario

Un negozio online registra gli ordini in un foglio con queste colonne:

`NumOrdine, DataOrdine, CodCliente, NomeCliente, CittàCliente, Prodotti (es. "P01-Tazza-2; P07-Piatto-1"), PrezziUnitari, TotaleOrdine`

Il codice cliente identifica il cliente; il codice prodotto identifica nome e prezzo di listino; un ordine ha più prodotti.

## Consegna

1. Quali violazioni della 1NF, 2NF e 3NF trovi?
2. Proponi il modello logico in 3NF con entità, chiavi primarie ed esterne e cardinalità.
3. Il team BI chiede di aggiungere `NomeCliente` nella tabella ordini per velocizzare i report: come chiami questa scelta e quando è accettabile?

<!-- SOLUZIONE -->

1. **1NF**: la colonna `Prodotti` contiene un gruppo ripetuto (più valori in un campo) e così `PrezziUnitari`.
   **2NF**: una volta separate le righe d'ordine con chiave (NumOrdine, CodProdotto), nome e prezzo di listino del prodotto dipendono solo da `CodProdotto` (dipendenza parziale).
   **3NF**: `NomeCliente` e `CittàCliente` dipendono da `CodCliente`, che non è la chiave dell'ordine (dipendenza transitiva). `TotaleOrdine` è un dato derivato.

2. Modello logico:
   - **Cliente** (PK `CodCliente`, Nome, Città)
   - **Prodotto** (PK `CodProdotto`, Nome, PrezzoListino)
   - **Ordine** (PK `NumOrdine`, DataOrdine, FK `CodCliente`)
   - **RigaOrdine** (PK `NumOrdine` + `CodProdotto`, Quantità, PrezzoApplicato)
   - Cliente 1 → 0..* Ordine; Ordine 1 → 1..* RigaOrdine; Prodotto 1 → 0..* RigaOrdine.
   - `RigaOrdine` è un'entità **dipendente** (associativa) che risolve la relazione molti-a-molti tra Ordine e Prodotto. `PrezzoApplicato` resta nella riga perché è il prezzo al momento dell'ordine, non quello di listino.

3. È una **denormalizzazione**: ridondanza controllata per migliorare le letture. È accettabile in un modello fisico o in un data warehouse, purché documentata e con un processo che mantenga i valori coerenti; non nel modello logico.
