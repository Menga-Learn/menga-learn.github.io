Tre argomenti valgono circa il **2%** dell'esame ciascuno: l'etica nel trattamento dei dati, big data e data science, e la valutazione della maturità. Pesano poco, ma le domande sono spesso facili se conosci le parole chiave.

## Etica nel trattamento dei dati (*Data Handling Ethics*)

L'etica riguarda come i dati vengono **raccolti, usati, conservati e condivisi** in modo corretto verso le persone. Il DMBOK richiama tre principi della ricerca su soggetti umani (Belmont Report):

- **rispetto per le persone** (autonomia, consenso);
- **beneficenza** (non nuocere, massimizzare i benefici);
- **giustizia** (trattamento equo).

Altri concetti da conoscere:

- principi del **GDPR**: liceità, correttezza e trasparenza; limitazione della finalità; minimizzazione; esattezza; limitazione della conservazione; integrità e riservatezza; responsabilizzazione (*accountability*);
- rischi di pratiche non etiche: **timing** (omettere o anticipare informazioni), visualizzazioni fuorvianti, definizioni poco chiare, **bias** nella raccolta o negli algoritmi, trasformazione e integrazione dei dati che crea profili non previsti, offuscamento dei dati;
- la reidentificazione: incrociando dati anonimizzati si possono riconoscere le persone.

Il DMBOK propone di creare una **cultura** etica del trattamento dei dati: valutare lo stato attuale, definire principi, un programma con formazione e un modello di rischio etico. La responsabilità di fondo resta del **business**, non solo dell'IT.

## Big data e data science

I big data sono descritti con le **V**: *Volume*, *Velocity*, *Variety*, *Viscosity*, *Volatility*, *Veracity* (il DMBOK ne cita sei). La data science combina dati, statistica e dominio per creare modelli predittivi.

Concetti chiave:

- **data lake**: archivio di dati grezzi in molti formati; senza governance e metadati diventa una *data swamp*;
- **schema on read**: la struttura si applica quando i dati si leggono, non quando si scrivono;
- architetture **MPP**, *shared nothing*, elaborazione distribuita (Hadoop, Spark) e *in-database*;
- ciclo della data science: definire la strategia e il problema, scegliere le fonti, acquisire e preparare i dati, sviluppare ipotesi e modelli, distribuire e monitorare;
- **machine learning** supervisionato, non supervisionato e per rinforzo;
- la **visualizzazione** dei dati come strumento di comprensione.

## Valutazione della maturità (*Data Management Maturity Assessment*)

Una **DMMA** misura le capacità di data management rispetto a una scala di livelli, di solito da 0 a 5: **0** nessuna capacità, **1** iniziale/ad hoc, **2** ripetibile, **3** definito, **4** gestito, **5** ottimizzato.

Serve a: capire lo stato attuale, individuare i punti deboli, definire una **roadmap** di miglioramento e misurare i progressi nel tempo. Esistono vari modelli (CMMI DMM, EDM Council DCAM, IBM, Gartner, Stanford). Fasi tipiche: pianificare (ambito, approccio), eseguire la valutazione (raccogliere dati, valutare), interpretare i risultati, creare un programma di miglioramento, rivalutare periodicamente.

## Organizzazione e ruoli

I modelli organizzativi del data management vanno dal **decentralizzato** al **centralizzato**, passando per **rete**, **ibrido** (*hub-and-spoke*) e **federato**. Un **Chief Data Officer (CDO)** guida spesso il programma. Ogni cambiamento richiede **gestione del cambiamento**: il DMBOK cita le otto fasi di **Kotter** (senso di urgenza, coalizione guida, visione, comunicazione, ostacoli, risultati rapidi, consolidare, ancorare nella cultura).
