Un report lento non viene usato. Ottimizzare significa ridurre la memoria del modello e il lavoro di ogni query.

## Ridurre il modello

Il motore VertiPaq comprime ogni colonna in base ai **valori distinti** (cardinalità). Le leve principali:

- **Rimuovi colonne** inutili, soprattutto quelle ad alta cardinalità (GUID, note libere, timestamp al secondo). Nascondere non basta: la colonna resta in memoria.
- **Rimuovi righe** che nessuno analizza: anni troppo vecchi, prodotti dismessi, righe di test. Filtra in Power Query, possibilmente con query folding.
- **Separa data e ora** e arrotonda l'ora se non serve il dettaglio al secondo.
- **Riduci la granularità**: se i report mostrano al massimo il dettaglio giornaliero per negozio, raggruppa le righe di scontrino per giorno e negozio.
- Usa tipi **interi** per le chiavi e disattiva *Data/ora automatica*.
- Evita colonne calcolate sui fatti quando puoi calcolarle a monte.

> Ridurre la granularità diminuisce le righe ma toglie dettaglio: verifica con gli utenti che nessuno debba scendere a quel livello. In alternativa usa un modello composito con tabelle di **aggregazione**.

## Performance Analyzer

Dalla scheda **Ottimizza › Performance Analyzer** registri i tempi di ogni visual mentre interagisci con il report. Per ogni visual vedi:

- **Query DAX**: il tempo del motore per calcolare i dati. Se è alto, intervieni su misure e modello.
- **Visualizzazione del visual**: il tempo per disegnarlo. Se è alto, il visual mostra troppi punti o è un visual personalizzato pesante.
- **Altro**: attese, ad esempio perché altri visual occupano il motore. Molti visual sulla stessa pagina aumentano questo tempo.
- **Query diretta** (in DirectQuery): il tempo della sorgente.

Con *Copia query* porti la query DAX del visual nella **vista query DAX** di Desktop, dove puoi eseguirla, modificarla e misurarla senza il resto della pagina.

## Misure più efficienti

- Usa **variabili** per non ricalcolare la stessa espressione.
- Filtra **colonne**, non tabelle intere: `CALCULATE ( [Vendite], Prodotto[Colore] = "Rosso" )` è meglio di `FILTER ( Vendite, RELATED ( Prodotto[Colore] ) = "Rosso" )`.
- Preferisci `DIVIDE` e `SELECTEDVALUE` a costrutti con `IF` e `HASONEVALUE` ripetuti.

## Report e relazioni

- Limita il numero di visual per pagina: ogni visual è una query. Usa segnalibri, drill-through e descrizioni comando per spostare il dettaglio altrove.
- Le relazioni **bidirezionali** e molti-a-molti aumentano il costo delle query: usale solo dove servono.
- Riduci i filtri di tipo *Top N* e le tabelle con migliaia di righe visibili.
