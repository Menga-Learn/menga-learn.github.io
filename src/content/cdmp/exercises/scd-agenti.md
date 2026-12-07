## Scenario

Una compagnia vende polizze tramite agenti. La dimensione Agente ha: codice agente, nome, email, area commerciale e livello provvigionale. Il business chiede:

- le vendite devono restare attribuite all'area in cui l'agente lavorava **al momento della vendita**;
- se un nome è scritto male basta correggerlo, senza storia;
- per il livello provvigionale interessa solo conoscere il valore attuale e quello precedente.

## Consegna

1. Quale tipo di Slowly Changing Dimension usi per ogni attributo?
2. Come cambia la struttura della tabella dimensione?
3. Qual è la granularità della tabella dei fatti delle vendite e quali dimensioni colleghi?
4. Approccio Inmon o Kimball: quale useresti per partire in fretta con un solo processo, e perché?

<!-- SOLUZIONE -->

1. **Area commerciale**: SCD **Tipo 2** (nuova riga a ogni cambio, storia completa). **Nome** ed **email**: **Tipo 1** (sovrascrittura). **Livello provvigionale**: **Tipo 3** (colonna con il valore precedente).

2. Serve una **chiave surrogata** (`AgenteKey`) oltre al codice agente naturale, più `DataInizioValidità`, `DataFineValidità` e un flag `Corrente` per il tipo 2; le colonne `LivelloAttuale` e `LivelloPrecedente` per il tipo 3. Le correzioni di tipo 1 aggiornano tutte le righe dell'agente.

3. Granularità: **una riga per polizza venduta** (o per riga di polizza). Dimensioni: Data, Agente (con la chiave surrogata della versione valida alla data di vendita), Prodotto, Cliente, Area. Misure: premio, provvigione.

4. **Kimball**: si parte da un processo di business (vendite) con un modello dimensionale e dimensioni conformi registrate nella bus matrix, così gli altri processi si aggiungono in seguito. L'approccio Inmon richiede prima un EDW normalizzato d'impresa: più solido nel lungo periodo ma più lento a produrre valore.
