La **qualità dei dati** (*Data Quality*) è la pianificazione, l'implementazione e il controllo di attività che applicano tecniche di gestione della qualità ai dati, per garantire che siano **adatti all'uso** (*fit for purpose*) di chi li consuma.

## Dimensioni della qualità

Il DMBOK presenta diversi insiemi di dimensioni (Strong-Wang, Redman, English, DAMA UK). Le più usate:

| Dimensione | Domanda |
| --- | --- |
| **Completezza** (*Completeness*) | Ci sono tutti i dati necessari? |
| **Unicità** (*Uniqueness*) | Ogni entità è registrata una sola volta? |
| **Tempestività** (*Timeliness*) | I dati sono disponibili quando servono? |
| **Validità** (*Validity*) | I valori rispettano il dominio, il formato, le regole? |
| **Accuratezza** (*Accuracy*) | I dati rappresentano correttamente la realtà? |
| **Coerenza** (*Consistency*) | I valori sono uguali tra sistemi e nel tempo? |

Altre: integrità, ragionevolezza (*reasonability*), attualità (*currency*), precisione.

> Validità e accuratezza sono diverse: "31/02/2025" non è valida; "12/05/1980" come data di nascita è valida, ma può essere inaccurata se la persona è nata un altro giorno.

## Cause dei problemi di qualità

- mancanza di **leadership** e di governance;
- processi di **inserimento** (*data entry*) poveri: interfacce, campi liberi, formazione;
- **elaborazione** e integrazione (ETL, conversioni, migrazioni);
- **progettazione** dei sistemi (vincoli mancanti, tipi di dati sbagliati);
- **correzioni manuali** che risolvono il sintomo ma non la causa.

## Il ciclo Shewhart/Deming (PDCA)

Il miglioramento della qualità segue il ciclo **Plan-Do-Check-Act**:

1. **Plan**: valutare l'ambito, l'impatto e le priorità dei problemi;
2. **Do**: affrontare le cause e correggere i dati;
3. **Check**: monitorare e misurare la qualità rispetto alle soglie;
4. **Act**: agire quando la qualità scende sotto le soglie.

## Attività principali

1. **Definire i dati di alta qualità** con i consumatori (requisiti).
2. Definire una **strategia** di qualità.
3. Individuare i **dati critici** (*critical data*) e le **regole di business**.
4. Eseguire una **valutazione iniziale** con la **profilazione** (*data profiling*): conteggi di null, valori distinti, min/max, frequenze, formati, dipendenze.
5. Individuare e dare **priorità** ai miglioramenti; definire obiettivi.
6. Sviluppare e distribuire le operazioni: **analisi delle cause radice** (*root cause analysis*), correzioni, **monitoraggio** con soglie e **Service Level Agreement** di qualità.

## Tecniche

- **Prevenzione** (meglio della correzione): controlli all'inserimento, vincoli, formazione, governance.
- **Azioni correttive**: automatiche, manuali dirette dal sistema, manuali.
- **Controlli di qualità e audit** nel codice; **misure di qualità** (*metrics*) misurabili, rilevanti per il business, accettabili, con responsabile.
- **Parsing e standardizzazione**, **trasformazione dei dati**, **arricchimento** (*enhancement*), **matching**.

## Report e costi

Il **report di qualità** mostra scorecard e trend. Il costo della scarsa qualità comprende rilavorazioni, decisioni sbagliate, perdite di reputazione e sanzioni. Per convincere la direzione serve un **business case** che colleghi i problemi ai loro impatti.
