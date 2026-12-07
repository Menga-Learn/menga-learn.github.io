## Scenario

Un'università ha quattro applicazioni: Iscrizioni, Didattica (piani di studio ed esami), Contabilità (tasse) e Portale studenti. Le entità principali sono Studente, Corso, Esame, Tassa.

- Iscrizioni crea gli studenti e li aggiorna; legge i corsi.
- Didattica crea i corsi e gli esami; legge gli studenti; aggiorna gli esami.
- Contabilità crea e aggiorna le tasse; legge gli studenti.
- Il Portale legge tutto e permette allo studente di aggiornare i propri recapiti.

## Consegna

1. Costruisci la matrice CRUD applicazioni × entità.
2. Quali problemi architetturali mette in evidenza?
3. Quale deliverable dell'architettura dei dati è questa matrice?

<!-- SOLUZIONE -->

1. Matrice:

| Applicazione | Studente | Corso | Esame | Tassa |
| --- | --- | --- | --- | --- |
| Iscrizioni | **C**, R, U | R | | |
| Didattica | R | **C**, R, U | **C**, R, U | |
| Contabilità | R | | | **C**, R, U |
| Portale | R, U | R | R | R |

2. **Studente** è aggiornato da due applicazioni (Iscrizioni e Portale): serve stabilire quale sia il **system of record** per i recapiti e come si sincronizzano, altrimenti nascono incoerenze. Studente è letto da tutti: è un candidato per la gestione come **dato master**. Ogni entità ha un solo creatore, il che è positivo per la governance.

3. È una parte del **Data Flow Design** (progetto dei flussi di dati), uno dei due deliverable principali dell'architettura dei dati insieme al **modello dei dati d'impresa**.
