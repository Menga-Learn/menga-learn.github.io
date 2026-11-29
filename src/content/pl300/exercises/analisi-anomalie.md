## Scenario

Il servizio clienti di un e-commerce ti dà un modello con le **recensioni** (voto 1–5, categoria prodotto, corriere, tempo di consegna in giorni, canale d'acquisto) e gli **ordini giornalieri** degli ultimi tre anni. Domande della direzione:

1. Quali fattori portano a recensioni da 1 o 2 stelle?
2. Ci sono giorni con un numero di ordini anomalo?
3. Quanti ordini dobbiamo aspettarci nei prossimi tre mesi?
4. Come si distribuiscono i clienti per spesa totale, in fasce di 100 €?
5. La direzione vuole seguire ogni mese l'obiettivo "tempo medio di consegna sotto i 3 giorni" con un responsabile e uno stato.

## Consegna

Indica per ciascuna domanda la funzionalità di Power BI da usare e come configurarla.

<!-- SOLUZIONE -->

1. **Visual Influenzatori chiave**: metti `Voto` in *Analizza* (scegliendo il valore 1 o 2, oppure una colonna "Recensione negativa" sì/no) e corriere, categoria, tempo di consegna e canale in *Spiega in base a*. La scheda *Segmenti principali* mostra le combinazioni di fattori più critiche. Per esplorare liberamente si può affiancare un **albero di scomposizione**.
2. **Rilevamento anomalie**: in un grafico a linee con asse data **continuo** e la misura `Ordini`, nel riquadro *Analisi* attiva *Trova anomalie* e regola la sensibilità. Cliccando un'anomalia, Power BI propone le possibili cause.
3. **Previsione**: nello stesso grafico a linee (una sola serie, asse continuo) aggiungi la *Previsione* nel riquadro Analisi con lunghezza 3 mesi (o 90 giorni), intervallo di confidenza del 95% e stagionalità, ad esempio, settimanale (7 punti se i dati sono giornalieri).
4. **Contenitori** (binning): crea una colonna o una tabella con la spesa totale per cliente e, con il tasto destro sulla colonna, *Nuovo gruppo › Contenitore* con dimensione 100. Poi un istogramma del numero di clienti per fascia.
5. **Metriche in una scorecard**: nel servizio crea una scorecard con la metrica "Tempo medio di consegna", target 3, valore collegato alla misura del report, proprietario, scadenza e stato (in linea / a rischio / in ritardo), aggiornabili con regole automatiche. La scorecard si condivide con la direzione e si segue nel tempo.
