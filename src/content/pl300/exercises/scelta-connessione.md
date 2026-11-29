## Scenario

Un'azienda di logistica ti chiede un report con tre fonti:

1. **Spedizioni**: database SQL Server nel data center aziendale, 400 milioni di righe, aggiornate di continuo. I responsabili di magazzino vogliono vedere le spedizioni dell'ultima ora.
2. **Anagrafica clienti**: tabella dello stesso SQL Server, 50.000 righe, cambia poche volte al giorno.
3. **Obiettivi commerciali**: file Excel su SharePoint Online, aggiornato a mano una volta al mese.

Il report deve essere veloce sui totali mensili, ma mostrare dati recenti quando si scende nel dettaglio.

## Consegna

1. Scegli la modalità di archiviazione (Import, DirectQuery, Dual) per ogni tabella e motiva.
2. Indica se serve un gateway e per quali origini.
3. Durante lo sviluppo compare un errore *Formula.Firewall* quando filtri le spedizioni con valori presi dal file Excel. Cosa controlli?

<!-- SOLUZIONE -->

### 1. Modalità di archiviazione

- **Spedizioni → DirectQuery**: volume enorme e necessità di dati dell'ultima ora. In Import non starebbero comodamente in memoria e sarebbero aggiornate solo al refresh.
- Per avere totali mensili veloci si può aggiungere una **tabella di aggregazione** in Import (spedizioni per giorno, cliente e magazzino) configurata con *Gestisci aggregazioni*: le query sui totali usano la tabella in memoria, il dettaglio va in DirectQuery.
- **Clienti → Dual**: è una dimensione collegata sia a una tabella DirectQuery sia, eventualmente, a tabelle Import. In Dual si comporta nel modo più efficiente a seconda della query ed evita relazioni "limitate".
- **Obiettivi → Import**: piccolo, cambia una volta al mese.

Il risultato è un **modello composito**.

### 2. Gateway

Sì, per **SQL Server** che è nella rete aziendale: il gateway serve sia per le query DirectQuery sulle spedizioni sia per il refresh delle tabelle Import/Dual da quel server. Il file su **SharePoint Online** è nel cloud e non richiede gateway.

### 3. Errore Formula.Firewall

L'errore nasce dalla combinazione di origini con **livelli di privacy** diversi o non impostati: Power Query impedisce di inviare dati del file al database. Controlla in *Impostazioni origine dati* che entrambe le origini abbiano livello **Organizzativo** (sono entrambe aziendali). In alternativa ristruttura le query in modo che il filtro avvenga dopo aver caricato entrambe le tabelle, ad esempio con un merge.
