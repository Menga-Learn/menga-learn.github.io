## Scenario

Una banca deve dimostrare all'autorità di vigilanza da dove provengono i numeri del report sul rischio di credito. Oggi le informazioni sono sparse: modelli in uno strumento di modellazione, job ETL documentati nei commenti del codice, definizioni in fogli Excel dei vari uffici, log dei caricamenti nello scheduler.

## Consegna

1. Classifica le informazioni disponibili in metadati di business, tecnici e operativi.
2. Che cosa ti serve per rispondere alla vigilanza e che cosa per valutare l'effetto di una modifica a una tabella sorgente?
3. Proponi un'architettura dei metadati e motiva la scelta.
4. Chi è responsabile delle definizioni?

<!-- SOLUZIONE -->

1. **Business**: definizioni nei fogli Excel, regole di calcolo dei KPI, proprietari dei dati. **Tecnici**: modelli fisici e logici, nomi di tabelle e colonne, logica ETL. **Operativi**: log dei caricamenti, orari, conteggi di righe ed errori.

2. Per la vigilanza serve il **lignaggio** (*data lineage*) dal report fino alle fonti, con le trasformazioni intermedie. Per una modifica a una tabella sorgente serve l'**analisi d'impatto**, che parte dalla tabella e mostra tutti gli oggetti a valle.

3. Un'architettura **centralizzata** (o ibrida) con un repository/catalogo che raccoglie automaticamente i metadati dagli strumenti di modellazione, ETL e scheduling. Pro: risposte veloci, storico, report unificati; serve però sincronizzazione regolare. Una distribuita dipenderebbe dalla disponibilità delle fonti e non conserverebbe lo storico richiesto dalla vigilanza.

4. Le definizioni sono metadati di business: le scrivono e mantengono i **business data steward**, approvate dalla governance e pubblicate nel **glossario di business**, collegato ai metadati tecnici del catalogo.
