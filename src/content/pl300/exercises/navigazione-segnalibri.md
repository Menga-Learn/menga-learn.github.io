## Scenario

Stai costruendo un report commerciale con tre pagine: **Panoramica**, **Clienti** e **Dettaglio cliente**. Richieste degli utenti:

1. Nella Panoramica, un pulsante deve alternare tra un grafico a barre per regione e una mappa, **senza perdere** le selezioni degli slicer.
2. Lo slicer **Anno** deve valere su tutte le pagine, ma essere visibile solo nella Panoramica.
3. Cliccando con il tasto destro su un cliente in qualsiasi visual si deve aprire la pagina Dettaglio cliente filtrata su quel cliente.
4. Passando il mouse su una regione deve comparire un mini grafico con l'andamento mensile di quella regione.
5. Selezionando una barra nel grafico per regione, il KPI "Vendite totali" in alto **non** deve cambiare.

## Consegna

Descrivi passo per passo come configuri ciascuna richiesta in Power BI Desktop.

<!-- SOLUZIONE -->

### 1. Alternare grafico e mappa

1. Sovrapponi i due visual nella stessa posizione.
2. Nel **riquadro Selezione** nascondi la mappa e crea il segnalibro *Vista barre*; poi nascondi le barre, mostra la mappa e crea *Vista mappa*.
3. Per entrambi i segnalibri **deseleziona *Dati*** (resta *Visualizza*) e, se vuoi, limita il segnalibro ai **visual selezionati** (i due visual). Così il segnalibro cambia solo la visibilità e non reimposta slicer e filtri.
4. Aggiungi due pulsanti con azione **Segnalibro** (o un navigatore di segnalibri).

### 2. Slicer Anno su tutte le pagine

Apri **Visualizza › Sincronizza filtri dei dati**, seleziona lo slicer e spunta la colonna **Sincronizza** su tutte e tre le pagine, ma la colonna **Visibile** solo sulla Panoramica.

### 3. Drill-through

Nella pagina **Dettaglio cliente** trascina `Cliente[Nome]` nell'area **Drill-through** del riquadro Visualizzazioni. Power BI aggiunge un pulsante *Indietro*. Da qualsiasi visual che contiene il cliente compare la voce *Drill-through › Dettaglio cliente*. Attiva *Mantieni tutti i filtri* se la pagina di dettaglio deve rispettare anche gli altri filtri di origine.

### 4. Descrizione comando personalizzata

Crea una nuova pagina, imposta *Tipo di pagina = Descrizione comando* e una dimensione piccola, aggiungi un grafico a linee per mese. Nel grafico per regione, in *Proprietà › Descrizione comando*, scegli **Pagina report** e seleziona la pagina creata. La pagina viene filtrata automaticamente sulla regione sotto il mouse.

### 5. Interazioni

Seleziona il grafico per regione, poi **Formato › Modifica interazioni** e sul KPI "Vendite totali" scegli **Nessuna**.
