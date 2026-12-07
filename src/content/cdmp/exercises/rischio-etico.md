## Scenario

Un'azienda di e-commerce vuole lanciare un modello di machine learning che assegna un "punteggio di affidabilità" ai clienti per decidere chi può pagare a rate. Il data scientist propone di usare: storico degli acquisti, CAP di residenza, età, dati di navigazione e una lista di dati comprata da un broker con abitudini sui social. I dati sono stati raccolti in origine "per migliorare l'esperienza di acquisto".

## Consegna

1. Individua almeno quattro rischi etici o di conformità.
2. Indica quali principi (Belmont e GDPR) sono coinvolti.
3. Proponi le misure da adottare prima del lancio.

<!-- SOLUZIONE -->

**1. Rischi**

- **Limitazione della finalità**: i dati raccolti per l'esperienza di acquisto vengono riusati per una decisione di credito.
- **Bias e discriminazione**: CAP ed età possono fare da *proxy* di caratteristiche protette e penalizzare gruppi interi.
- **Dati di terze parti** di provenienza dubbia: consenso e liceità non verificati.
- **Decisione automatizzata** con effetti significativi sulla persona senza intervento umano né spiegazione.
- **Trasparenza**: i clienti non sanno di essere valutati.

**2. Principi**

- Belmont: **rispetto per le persone** (consenso), **giustizia** (trattamento equo), **beneficenza** (evitare danni).
- GDPR: liceità, correttezza e trasparenza; limitazione della finalità; minimizzazione; responsabilizzazione; diritti sulle decisioni automatizzate.

**3. Misure**

- Valutazione d'impatto (DPIA) e revisione da parte del comitato di governance/etica.
- Base giuridica e informativa aggiornate; rinuncia ai dati del broker se non se ne dimostra la liceità.
- Rimuovere le variabili *proxy*, testare il modello per bias su gruppi diversi e documentarlo.
- Prevedere revisione umana e diritto di contestazione.
- Monitorare il modello nel tempo e registrare le decisioni (accountability).
