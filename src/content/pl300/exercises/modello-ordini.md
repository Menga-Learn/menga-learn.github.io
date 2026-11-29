## Scenario

Ricevi un'unica tabella piatta `Ordini` esportata dal gestionale:

`IdOrdine, RigaOrdine, DataOrdine, DataSpedizione, CodiceCliente, NomeCliente, CittàCliente, CodiceProdotto, NomeProdotto, Categoria, Sottocategoria, Quantità, PrezzoUnitario, Sconto, NoteInterne`

Gli utenti vogliono analizzare il fatturato per cliente, prodotto, categoria, per data d'ordine **e** per data di spedizione.

## Consegna

1. Progetta uno schema a stella: quali tabelle crei in Power Query e come?
2. Come gestisci le due date?
3. Elenca le proprietà del modello che configureresti prima di consegnarlo agli autori dei report.

<!-- SOLUZIONE -->

### 1. Schema a stella

Parti dalla query `Ordini` (con *Abilita caricamento* disattivato) e crea tre query di **riferimento**:

- **Cliente**: `CodiceCliente`, `NomeCliente`, `CittàCliente` → *Rimuovi duplicati* su `CodiceCliente`.
- **Prodotto**: `CodiceProdotto`, `NomeProdotto`, `Sottocategoria`, `Categoria` → *Rimuovi duplicati* su `CodiceProdotto`. La gerarchia resta **denormalizzata** in un'unica dimensione.
- **Vendite** (fatti): `IdOrdine`, `RigaOrdine`, `DataOrdine`, `DataSpedizione`, `CodiceCliente`, `CodiceProdotto`, `Quantità`, `PrezzoUnitario`, `Sconto`. La colonna `NoteInterne` viene **rimossa**: è testo libero ad alta cardinalità e nessuno la analizza.

Si usano query di riferimento perché tutte dipendono dalla stessa query grezza: se cambia la sorgente, si corregge in un punto solo.

Aggiungi una tabella **Data** (in DAX con `CALENDAR` o in Power Query) e contrassegnala come tabella data.

### 2. Due date

Due possibilità:

- Una sola tabella Data con relazione **attiva** su `DataOrdine` e **inattiva** su `DataSpedizione`, più misure dedicate con `USERELATIONSHIP`:

~~~dax
Fatturato per spedizione =
CALCULATE ( [Fatturato], USERELATIONSHIP ( Vendite[DataSpedizione], 'Data'[Data] ) )
~~~

- Oppure due tabelle data (dimensione con **ruoli multipli**): "Data ordine" e "Data spedizione", ciascuna con una relazione attiva. È più semplice per gli utenti, che possono usare slicer distinti.

### 3. Proprietà del modello

- Relazioni 1:* a direzione **singola** dalle dimensioni ai fatti.
- Chiavi esterne (`CodiceCliente`, `CodiceProdotto`, date) **nascoste** nella tabella Vendite.
- Misure esplicite (`Fatturato = SUMX ( Vendite, Vendite[Quantità] * Vendite[PrezzoUnitario] * ( 1 - Vendite[Sconto] ) )`) in una cartella, con formato valuta; colonne numeriche grezze nascoste.
- `NomeMese` ordinato per `NumeroMese`; `Anno` con *Non riepilogare*.
- Categoria dati **Città** su `CittàCliente` per le mappe.
- Gerarchia Categoria → Sottocategoria → Prodotto per il drill-down.
- *Data/ora automatica* disattivata.
