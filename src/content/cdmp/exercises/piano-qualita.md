## Scenario

Un ospedale scopre che il 12% delle prenotazioni di esami ha un numero di telefono non valido e il 4% dei pazienti è registrato due volte. Le chiamate di promemoria falliscono e alcuni esami vengono persi. Il personale dell'accettazione corregge a mano i numeri quando i pazienti si presentano.

## Consegna

1. Quali dimensioni della qualità sono coinvolte?
2. Descrivi come applicheresti il ciclo PDCA.
3. Proponi tre regole di qualità misurabili e una soglia per ciascuna.
4. Perché la correzione manuale all'accettazione non basta?

<!-- SOLUZIONE -->

1. **Validità** (formato del telefono), **unicità** (pazienti duplicati), indirettamente **accuratezza** (un numero valido può essere comunque sbagliato) e **completezza** (numeri mancanti).

2. **Plan**: profilare i dati anagrafici, quantificare l'impatto (esami persi, costi) e dare priorità al telefono e ai duplicati. **Do**: analisi delle cause radice (campo libero nell'interfaccia, nessun controllo dei duplicati all'inserimento), introdurre controlli di formato e una ricerca del paziente prima della creazione, ripulire i dati esistenti. **Check**: monitorare le regole con soglie e una scorecard settimanale. **Act**: se una soglia viene superata, aprire una questione e rivedere il processo.

3. Esempi:
   - "Telefono in formato valido" ≥ 99% dei pazienti attivi;
   - "Pazienti potenzialmente duplicati (stesso codice fiscale)" ≤ 0,1%;
   - "Prenotazioni con telefono compilato" ≥ 98%.
   Ogni regola ha un responsabile (lo steward dell'anagrafica) e una frequenza di misura.

4. Risolve il **sintomo** e non la **causa**: i dati sbagliati continuano a entrare, la correzione è tardiva (il promemoria è già fallito), non è tracciata né misurata. Il DMBOK privilegia la **prevenzione** e l'analisi delle cause radice.
