## Scenario

Il database ordini di un e-commerce lavora 24 ore su 24. Il business chiede:

- in caso di guasto il sito deve tornare a ricevere ordini entro **30 minuti**;
- non si possono perdere più di **5 minuti** di ordini;
- ogni domenica alle 3:00 c'è una finestra di manutenzione di un'ora.

Oggi si esegue solo un backup completo ogni notte.

## Consegna

1. Quali sono RTO e RPO richiesti? Il backup attuale li rispetta?
2. Quale strategia di backup e disponibilità proponi?
3. La finestra della domenica conta nella disponibilità dello SLA?
4. Il database è distribuito in due data center: secondo il teorema CAP, cosa succede se il collegamento tra i due si interrompe?

<!-- SOLUZIONE -->

1. **RTO = 30 minuti**, **RPO = 5 minuti**. Il backup notturno no: si potrebbe perdere fino a un giorno di ordini (RPO 24 ore), e il ripristino di un backup completo può richiedere più di 30 minuti.

2. Backup **completo** settimanale, **differenziale** o **incrementale** giornaliero e backup dei **log delle transazioni** ogni pochi minuti (≤ 5). Per l'RTO, una **replica** in standby (sincrona o quasi) con failover automatico o rapido. Piano di **disaster recovery** testato periodicamente.

3. Di solito lo SLA distingue le interruzioni **pianificate** (la manutenzione concordata) da quelle **non pianificate**; la finestra concordata è spesso esclusa dal calcolo, ma va scritto esplicitamente nello SLA.

4. Con una partizione di rete bisogna scegliere tra **coerenza** e **disponibilità**: o si sospendono le scritture su un lato (coerenza), o entrambi continuano ad accettare ordini con il rischio di dati divergenti da riconciliare (disponibilità, *eventual consistency*).
