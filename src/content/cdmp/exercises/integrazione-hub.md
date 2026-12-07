## Scenario

Un gruppo industriale ha otto applicazioni che si scambiano dati con interfacce punto-punto scritte negli anni. Ogni modifica a un formato rompe qualche interfaccia. Nuovi requisiti:

- il magazzino deve sapere entro pochi secondi quando viene confermato un ordine;
- il data warehouse si carica ogni notte;
- l'amministrazione vuole consultare i dati di tre sistemi senza copiarli in un nuovo database.

## Consegna

1. Quante interfacce possono servire con il modello punto-punto e otto sistemi?
2. Quale modello di interazione e quale architettura proponi?
3. Quale latenza e quale tecnica useresti per ciascun requisito?
4. Quale deliverable documenta le regole di trasformazione?

<!-- SOLUZIONE -->

1. Fino a **n(n-1)/2 = 28** interfacce bidirezionali (56 se si contano le direzioni). Per questo il punto-punto non scala.

2. Un modello **hub-and-spoke** con un **Enterprise Service Bus** o una piattaforma di integrazione, con un **modello canonico** come formato di scambio: ogni sistema traduce solo da e verso il formato canonico. Per gli eventi, **publish and subscribe**.

3. - Ordini → magazzino: **event-driven / near real-time**, messaggi **asincroni** pubblicati alla conferma dell'ordine.
   - Data warehouse: **batch** notturno, possibilmente con **Change Data Capture** per caricare solo le modifiche.
   - Amministrazione: **virtualizzazione / federazione dei dati**, che espone una vista unica senza copiare i dati.

4. Il **mapping sorgente-destinazione** (*source-to-target mapping*), che per ogni campo indica origine, trasformazioni e regole; i suoi metadati alimentano il lignaggio.
