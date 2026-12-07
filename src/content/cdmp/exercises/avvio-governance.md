## Scenario

Una catena di farmacie ha tre divisioni (retail, online, logistica) con sistemi diversi. Ogni divisione calcola in modo diverso il "numero di clienti" e i report alla direzione non tornano mai. Le divisioni hanno una certa autonomia, ma la direzione vuole regole comuni sui dati dei clienti e dei prodotti. Non esiste alcun programma di governance.

## Consegna

1. Quale modello operativo di governance proponi e perché?
2. Quali organi e ruoli crei?
3. Quali sono i primi deliverable?
4. Come gestirai il conflitto sulla definizione di "cliente"?
5. Quali metriche userai nel primo anno?

<!-- SOLUZIONE -->

1. **Modello federato**: un Data Governance Office centrale definisce politiche e standard comuni (clienti, prodotti), mentre le divisioni mantengono steward propri e una parte di autonomia. Un modello centralizzato sarebbe poco accettato; uno replicato non garantirebbe regole comuni.

2. **Data Governance Council** (direzione e responsabili delle divisioni) che approva politiche e risolve le escalation; **Data Governance Office** che coordina; **Executive Data Steward** per i domini Cliente e Prodotto; **Business Data Steward** per ogni divisione; **Technical Data Steward** nei team IT.

3. **Valutazione della prontezza** (readiness) e dello stato attuale; **charter** e strategia della governance; **politiche** iniziali (proprietà dei dati, qualità, accesso); **glossario di business** con i primi termini critici; processo di **gestione delle questioni**; piano di comunicazione e gestione del cambiamento.

4. È una **questione di governance**: lo steward del dominio Cliente raccoglie le definizioni, ne analizza le differenze e propone una definizione d'impresa (con eventuali varianti con nome diverso, come "cliente online attivo"). Se non c'è accordo, la questione sale al **council**. La decisione è registrata nel glossario e comunicata.

5. Metriche di **valore** (report riconciliati, tempo risparmiato), di **efficacia** (questioni risolte e tempi di risoluzione, termini approvati nel glossario) e di **sostenibilità** (partecipazione degli steward, adozione delle politiche).
