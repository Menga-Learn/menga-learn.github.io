## Scenario

Un report Import di vendite al dettaglio impiega 15 secondi ad aprire la pagina principale. Il file pesa 1,8 GB. Analizzando il modello trovi:

- la tabella `Scontrini` con 300 milioni di righe, una per articolo venduto, dal 2012 a oggi;
- una colonna `DataOraScontrino` con data e ora al secondo e una colonna `IdTransazione` di tipo testo (GUID);
- *Data/ora automatica* attiva;
- relazioni bidirezionali tra tutte le dimensioni e i fatti;
- la pagina principale contiene 28 visual, tra cui una tabella con 5.000 righe visibili.

Gli utenti analizzano al massimo il dettaglio giornaliero per negozio e prodotto, degli ultimi 5 anni.

## Consegna

1. Come usi Performance Analyzer per capire dove si perde tempo?
2. Proponi almeno cinque interventi, in ordine di impatto.

<!-- SOLUZIONE -->

### 1. Diagnosi

Apri **Ottimizza › Performance Analyzer**, avvia la registrazione e **aggiorna i visual**. Per ogni visual guarda:

- **Query DAX** alta → problema di modello o di misure. Usa *Copia query* e incollala nella **vista query DAX** per misurarla e provare varianti.
- **Visualizzazione** alta → il visual disegna troppi elementi (la tabella da 5.000 righe).
- **Altro** alto → il visual aspetta gli altri: troppi visual sulla pagina.

### 2. Interventi

1. **Ridurre la granularità**: gli utenti non usano il dettaglio per scontrino. Raggruppa in Power Query per giorno, negozio e prodotto (somma di quantità e importo): le righe calano di ordini di grandezza.
2. **Rimuovere righe**: tieni solo gli ultimi 5 anni (filtro sulla data, possibilmente con query folding). Con l'aggiornamento incrementale si gestisce anche la finestra mobile.
3. **Rimuovere colonne ad alta cardinalità**: `IdTransazione` (GUID) sparisce con il raggruppamento; `DataOraScontrino` diventa una colonna **Data** senza ora.
4. **Disattivare Data/ora automatica** e usare una tabella data comune.
5. **Relazioni a direzione singola**: le relazioni bidirezionali ovunque aumentano il costo di ogni query e possono creare ambiguità. Usa `CROSSFILTER` solo nelle misure che ne hanno bisogno.
6. **Ridisegnare la pagina**: meno visual (ad esempio 8–10), sposta la tabella di dettaglio su una pagina di **drill-through** e usa descrizioni comando personalizzate per i dettagli.

Dopo ogni modifica ripeti la registrazione con Performance Analyzer per misurare il miglioramento.
