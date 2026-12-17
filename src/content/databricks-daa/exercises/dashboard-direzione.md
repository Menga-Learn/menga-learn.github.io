## Scenario

La direzione commerciale vuole una dashboard AI/BI con:

- una pagina **Sintesi** con il fatturato del mese rispetto all'obiettivo, l'andamento giornaliero degli ultimi 90 giorni e il confronto tra le 8 regioni;
- una pagina **Prodotti** con la quota delle 3 linee di prodotto sul totale e la relazione tra sconto medio e margine per prodotto;
- un filtro per regione valido per entrambe le pagine e un logo aziendale;
- la dashboard pronta ogni mattina alle 7:30 e una copia PDF via email ai 5 direttori;
- i responsabili regionali (gruppo `resp_regione`) devono vedere solo la propria regione; la tabella ha un row filter per regione;
- un avviso su Teams se gli ordini del giorno precedente sono meno di 200.

## Consegna

Descrivi come costruisci la dashboard: dataset, pagine, visualizzazioni scelte, filtri, pubblicazione, pianificazione e alert.

<!-- SOLUZIONE -->

**Dataset**

- `vendite_giornaliere`: query SQL con un **parametro** `:giorni` (default 90) per limitare i dati letti; meglio ancora se punta a una materialized view gold.
- `obiettivi`: tabella degli obiettivi mensili per regione.
- `prodotti`: query con sconto medio, margine e linea per prodotto.

**Pagine e visualizzazioni**

| Pagina | Informazione | Visualizzazione |
|---|---|---|
| Sintesi | Fatturato del mese vs obiettivo | **Contatore** con valore di confronto |
| Sintesi | Andamento giornaliero | **Linee** |
| Sintesi | Confronto tra 8 regioni | **Barre** ordinate |
| Prodotti | Quota di 3 linee sul totale | **Torta/ciambella** (solo 3 parti) o barre in pila al 100% |
| Prodotti | Sconto vs margine | **Dispersione** (un punto per prodotto) |

Il logo va in un widget **immagine**, i titoli in widget di **testo**. Il filtro regione è un widget filtro **globale**/collegato ai campi `regione` dei dataset di entrambe le pagine.

**Pubblicazione e permessi**

- Pubblica **senza credenziali incorporate**: ogni utente interroga i dati con i propri permessi, così il **row filter** mostra ai responsabili regionali solo la loro regione. Con credenziali incorporate tutti vedrebbero i dati del publisher.
- Concedi **CAN VIEW/CAN RUN** al gruppo dei direttori e a `resp_regione`; i destinatari hanno bisogno anche di `SELECT` sulle tabelle e di poter usare il warehouse.

**Pianificazione**

- Schedule giornaliero alle **7:30** (fuso orario corretto) sulla dashboard pubblicata, con i 5 direttori come **iscritti** per ricevere il PDF.

**Alert**

- Query: `SELECT count(*) AS ordini FROM prod.vendite.ordini WHERE data_ordine = current_date() - 1`.
- Condizione: `ordini < 200`; pianificazione ogni mattina; destinatario: la **notification destination** Microsoft Teams configurata dall'amministratore.
