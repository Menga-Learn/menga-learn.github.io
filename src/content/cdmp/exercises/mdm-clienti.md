## Scenario

Una utility ha clienti in tre sistemi: fatturazione (autorevole per indirizzo di fornitura), CRM (autorevole per email e telefono) e portale web. Lo stesso cliente ha identificativi diversi nei tre sistemi. Il marketing vuole una vista unica dei clienti; i sistemi esistenti non possono essere sostituiti a breve e devono continuare a creare i clienti.

## Consegna

1. Quale stile di hub MDM proponi?
2. Descrivi le fasi per arrivare alla golden record.
3. Definisci le regole di sopravvivenza (survivorship).
4. Come gestisci i casi in cui il matching non è sicuro? Quale errore è più grave?

<!-- SOLUZIONE -->

1. I sistemi continuano a creare i clienti, quindi **non** un transaction hub. Un hub **consolidato** (copia in sola lettura per la vista unica) è adatto al marketing; un **registry** basterebbe se servissero solo i collegamenti tra identificativi. Scelta: consolidato, con un indice di riferimento incrociato degli identificativi.

2. Modello dei dati master del Cliente e individuazione delle fonti autorevoli; **acquisizione**; **standardizzazione** (indirizzi, nomi, telefoni); **matching** e **risoluzione delle entità**; **consolidamento** con le regole di sopravvivenza; **distribuzione** della vista ai consumatori; manutenzione continua con steward.

3. Esempi: indirizzo di fornitura dalla **fatturazione**; email e telefono dal **CRM**; in caso di parità, il valore aggiornato più di recente; il consenso privacy dal sistema che l'ha raccolto con data più recente.

4. Regole probabilistiche con due soglie: sopra la soglia alta → **match** automatico; tra le soglie → **possible match** mandato alla revisione di uno steward; sotto → non-match. Il **falso positivo** (unire due clienti diversi) è più grave: mescola dati di persone diverse, crea problemi di privacy e fatturazione ed è difficile da annullare.
