Oltre a mostrare i numeri, Power BI aiuta a **trovare** pattern, tendenze e valori anomali, anche con funzionalità di intelligenza artificiale.

## La funzionalità Analizza

Con il tasto destro su un punto di un grafico, **Analizza › Spiega l'aumento** (o *la diminuzione*) confronta il punto con il precedente e propone i fattori che spiegano la differenza. *Trova dove questa distribuzione è diversa* individua le categorie che si comportano diversamente dal resto.

## Raggruppamenti, contenitori e clustering

- **Gruppi**: unisci manualmente valori di una colonna (ad esempio paesi in "Europa del Sud"). Power BI crea una nuova colonna di gruppo.
- **Contenitori** (binning): dividi una colonna numerica o di date in intervalli di ampiezza fissa (fasce d'età di 10 anni) o in un numero di contenitori.
- **Clustering**: nel grafico a dispersione, *Trova automaticamente i cluster* raggruppa i punti simili e crea una nuova colonna con il cluster di appartenenza.

## Visual di intelligenza artificiale

| Visual | A cosa serve |
| --- | --- |
| **Influenzatori chiave** | Quali fattori fanno aumentare o diminuire una metrica (es. cosa influenza una recensione negativa) |
| **Albero di scomposizione** | Scomporre una misura su più dimensioni scegliendo l'ordine, anche con suggerimenti di IA (*valore più alto / più basso*) |
| **Domande e risposte** (Q&A) | Fare domande in linguaggio naturale sui dati |
| **Riepilogo narrativo** | Testo generato che descrive i dati |

## Linee di riferimento, barre di errore e previsioni

Nel riquadro **Analisi** di molti visual puoi aggiungere:

- linee **costanti**, di **media**, **mediana**, **minimo**, **massimo**, **percentile** e la **linea di tendenza**;
- **barre di errore** per mostrare intervalli di incertezza (ad esempio limite inferiore e superiore di una stima);
- la **previsione** (forecast) nei grafici a linee con asse temporale continuo: imposti la lunghezza della previsione, l'intervallo di confidenza e la stagionalità.

> La previsione è disponibile solo con un asse **continuo** di date e una sola serie di valori.

## Rilevamento anomalie

Nei grafici a linee con asse temporale, *Trova anomalie* evidenzia i punti fuori dall'intervallo atteso e, al clic, propone possibili spiegazioni. Puoi regolarne la **sensibilità**.

In alternativa, gli outlier si individuano con un grafico a dispersione, con linee di riferimento (media ± deviazione standard) o con una misura DAX che confronta ogni valore con la media.

## Scorecard e metriche

Le **metriche** (in passato *obiettivi*) nel servizio Power BI tengono traccia di valori rispetto a un **target**, con stato (in linea, a rischio, in ritardo), proprietario, data di scadenza e note. Le metriche si raccolgono in una **scorecard**, possono essere collegate ai dati di un report e aggiornarsi da sole, e si organizzano in sotto-metriche.
