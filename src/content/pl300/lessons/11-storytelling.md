Un report non è solo un insieme di grafici: deve guidare l'utente. Power BI offre molti strumenti per l'**usabilità** e lo **storytelling**.

## Segnalibri e riquadro Selezione

Un **segnalibro** salva lo stato di una pagina: filtri, slicer, ordinamento, drill e **visibilità** dei visual. Per ogni segnalibro scegli cosa catturare: *Dati*, *Visualizza*, *Pagina corrente*, *Tutti i visual* o solo i *visual selezionati*.

Con il **riquadro Selezione** mostri, nascondi, rinomini e raggruppi i visual e ne definisci l'ordine di sovrapposizione (layer) e l'**ordine di tabulazione** per la navigazione da tastiera.

Combinandoli crei ad esempio un pulsante "Mostra tabella / Mostra grafico": due segnalibri, ciascuno con un visual visibile e l'altro nascosto, collegati a due pulsanti. Per questo caso deseleziona *Dati* nel segnalibro, così cambiare vista non reimposta i filtri dell'utente.

## Navigazione

- I **pulsanti** possono avere l'azione *Navigazione pagina*, *Segnalibro*, *Indietro*, *Drill-through*, *URL web*, *Domande e risposte*.
- Il **navigatore di pagine** e il **navigatore di segnalibri** creano automaticamente una barra di pulsanti.
- In Desktop si usa **Ctrl+clic** per seguire un pulsante; nel servizio basta il clic.

## Descrizioni comando personalizzate

Una pagina di tipo **descrizione comando** (tooltip) viene mostrata quando l'utente passa sopra un punto di un visual, già filtrata su quel punto. Nel visual di origine, in *Descrizione comando*, scegli *Pagina report* e indica la pagina.

## Drill-through e drill-down

- **Drill-down**: scendi lungo una gerarchia **nello stesso visual** (Anno → Trimestre → Mese).
- **Drill-through**: passi a **un'altra pagina** di dettaglio filtrata sul valore cliccato. Sulla pagina di destinazione aggiungi i campi nel pannello *Drill-through*; Power BI inserisce automaticamente un pulsante *Indietro*. Con *Mantieni tutti i filtri* la destinazione eredita anche gli altri filtri della pagina di origine.

## Interazioni tra visual

Per impostazione predefinita, selezionare un punto in un visual **evidenzia** (highlight) o **filtra** gli altri. Con *Formato › Modifica interazioni* scegli per ogni coppia di visual: *Filtro*, *Evidenziazione* o *Nessuna*.

## Sincronizzare gli slicer

Dal riquadro **Sincronizza filtri dei dati** (*Visualizza › Sincronizza filtri dei dati*) decidi su quali pagine uno slicer è **visibile** e su quali **filtra**, anche se non è visibile. Così una selezione sull'anno vale in tutto il report.

## Ordinamento

Un visual si ordina per qualsiasi campo dal menu *Altre opzioni › Ordina asse*. Per ordinare un testo secondo un altro campo (i mesi per numero) usa **Ordina per colonna** nel modello.

## Esportazione, dispositivi mobili e Copilot

- Nelle **impostazioni del report** e nelle impostazioni del tenant decidi se gli utenti possono esportare *dati riepilogati*, *dati sottostanti* o nulla.
- Il **layout per dispositivi mobili** (*Visualizza › Layout per dispositivi mobili*) crea una versione verticale della pagina per l'app Power BI su smartphone: trascini i visual su una griglia dedicata.
- Il visual **Riepilogo narrativo** di Copilot genera un testo che descrive i dati della pagina e si aggiorna con i filtri.
