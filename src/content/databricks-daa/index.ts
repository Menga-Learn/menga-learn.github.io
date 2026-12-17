import type { Certification } from '../../types';
import { modules } from './modules';
import { questions } from './questions';

export const databricksDaa: Certification = {
  id: 'databricks-da-associate',
  code: 'DA Associate',
  title: 'Databricks Certified Data Analyst Associate',
  vendor: 'Databricks',
  area: 'databricks',
  level: 'Associate',
  description:
    'Analizza e presenta i dati con Databricks SQL: query sui SQL warehouse, dashboard AI/BI, alert, Genie space, modellazione a stella e governance con Unity Catalog.',
  accent: '#9a4a1c',
  accentDark: '#eab48e',
  exam: {
    durationMinutes: 90,
    passingScore: 700,
    maxScore: 1000,
    simulationQuestions: 45,
    notes: [
      "L'esame reale ha 45 domande valutate a risposta multipla in 90 minuti, più fino a 10 domande non valutate (il tempo aggiuntivo è già incluso). Non sono ammessi materiali di consultazione.",
      "L'esame è solo in inglese: nelle lezioni i nomi delle funzioni restano in inglese (dashboard, Genie space, SQL warehouse, query profile).",
      'I pesi dei domini sono quelli della guida ufficiale (aggiornata l\'8 ottobre 2026, esame in vigore dal 19 ottobre 2026).',
      'Databricks non indica una soglia ufficiale nella guida: la soglia di 700/1000 della simulazione è solo un riferimento per allenarsi.',
      'Costo 200 USD, validità 2 anni; per rinnovare si ripete l\'esame. Controlla la pagina ufficiale prima di prenotare.',
    ],
  },
  domains: [
    {
      id: 'piattaforma',
      title: 'La Databricks Data Intelligence Platform',
      weight: '11%',
      description: 'Componenti della piattaforma, oggetti e lineage in Catalog Explorer, Marketplace.',
      skills: [
        'Descrivere i componenti principali: Mosaic AI, Lakeflow (pipeline e Jobs), Delta Lake, Lakebase, Unity Catalog e Databricks SQL',
        'Conoscere in Catalog Explorer catalog, schemi, tipi di tabella, controlli di accesso, viste, tabelle certificate, metric view e lineage',
        'Descrivere ruolo e funzionalità di Databricks Marketplace',
      ],
    },
    {
      id: 'gestione',
      title: 'Gestione dei dati',
      weight: '8%',
      description: 'Dataset certificati, tag governati, lineage e pulizia dei dati con SQL.',
      skills: [
        'Usare Unity Catalog per trovare, interrogare e gestire i dataset certificati',
        'Applicare tag governati e consultare il lineage (anche esterno) in Catalog Explorer',
        'Pulire le tabelle di Unity Catalog con SQL rimuovendo dati non validi e gestendo i valori mancanti',
      ],
    },
    {
      id: 'importazione',
      title: 'Importazione dei dati',
      weight: '5%',
      description: 'Modi di portare dati in Databricks e upload dall\'interfaccia.',
      skills: [
        'Spiegare i metodi di importazione: S3, Delta Sharing, API, Auto Loader, connettori Lakeflow Connect e Marketplace',
        "Caricare un file di dati dall'interfaccia del workspace",
      ],
    },
    {
      id: 'query',
      title: 'Eseguire query con Databricks SQL e SQL warehouse',
      weight: '20%',
      description: 'Genie Code, warehouse, federation, viste, aggregazioni, join, tabelle e time travel.',
      skills: [
        'Usare Genie Code (già Databricks Assistant) nei notebook e nel SQL editor per scrivere e correggere query',
        "Spiegare il ruolo del SQL warehouse nell'esecuzione delle query",
        'Unire una tabella Delta a una sorgente federata per analisi tra sistemi',
        'Creare materialized view e distinguerle da streaming table e viste dinamiche',
        'Eseguire aggregazioni: conteggi, conteggio distinto approssimato, medie e statistiche di sintesi',
        'Combinare tabelle con join (inner, left, right e altri) su una o più chiavi e con union e union all',
        'Ordinare e filtrare i dati',
        'Creare tabelle gestite ed esterne, anche unificate da sorgenti CSV, Parquet e Delta',
        'Usare il time travel di Delta Lake per interrogare versioni passate',
      ],
    },
    {
      id: 'analisi',
      title: 'Analisi delle query',
      weight: '15%',
      description: 'Photon, query lente, audit Delta, cache, Predictive Optimization e correzione delle query.',
      skills: [
        'Descrivere funzionalità, vantaggi e carichi supportati da Photon',
        'Individuare le query lente con query insights, Query profile e log',
        'Usare audit, storia e validazione di Delta Lake per confrontare risultati e andamenti nel tempo',
        'Usare query history e cache per ridurre tempi di sviluppo e latenza',
        'Valutare quando Predictive Optimization e Liquid Clustering automatico migliorano le prestazioni',
        'Correggere una query perché restituisca il risultato atteso',
      ],
    },
    {
      id: 'dashboard',
      title: 'Dashboard e visualizzazioni',
      weight: '16%',
      description: 'Dashboard AI/BI, visualizzazioni, parametri, condivisione, pianificazioni e alert.',
      skills: [
        'Costruire dashboard AI/BI con più pagine, più dataset e widget (grafici, testo, immagini)',
        'Creare visualizzazioni nei notebook e nel SQL editor',
        'Definire, configurare e provare parametri nelle query e nelle dashboard',
        'Impostare i permessi delle dashboard per utenti, gruppi, link condivisibili e incorporamento in app esterne',
        'Pianificare l\'aggiornamento automatico delle dashboard',
        'Configurare alert con soglia e destinazione delle notifiche',
        'Scegliere il tipo di visualizzazione che comunica meglio un insight',
      ],
    },
    {
      id: 'genie',
      title: 'AI/BI Genie (Genie space)',
      weight: '12%',
      description: 'Scopo e componenti, creazione e cura, permessi e distribuzione, ottimizzazione.',
      skills: [
        'Descrivere scopo, funzionalità e componenti dei Genie space',
        'Creare un Genie space con domande di esempio, istruzioni di dominio, SQL warehouse, dataset curati e trusted asset',
        'Impostare i permessi e condividere gli spazi con link, incorporamento, app esterne e app per i canali',
        'Migliorare uno spazio seguendo domande, accuratezza e feedback, aggiornando istruzioni e trusted asset, validando con i benchmark e aggiornando i metadati',
      ],
    },
    {
      id: 'modellazione',
      title: 'Modellazione dei dati con Databricks SQL',
      weight: '5%',
      description: 'Schemi a stella, a fiocco di neve e Data Vault nella medallion.',
      skills: [
        'Applicare schemi a stella, a fiocco di neve e Data Vault ai carichi analitici',
        "Spiegare come questi modelli si collocano nell'architettura medallion",
      ],
    },
    {
      id: 'sicurezza',
      title: 'Protezione dei dati',
      weight: '8%',
      description: 'Ruoli e condivisione in Unity Catalog, nome a tre livelli, proprietà e PII.',
      skills: [
        'Usare ruoli e impostazioni di condivisione di Unity Catalog per proteggere gli oggetti',
        'Spiegare il nome a tre livelli (catalog, schema, tabella o volume)',
        'Applicare buone pratiche di storage e gestione, come la proprietà delle tabelle e la protezione delle PII',
      ],
    },
  ],
  modules,
  questions,
  resources: [
    {
      title: 'Pagina ufficiale della certificazione Data Analyst Associate',
      url: 'https://www.databricks.com/learn/certification/data-analyst-associate',
    },
    {
      title: "Guida d'esame ufficiale (aggiornata l'8 ottobre 2026, PDF)",
      url: 'https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Analyst-Associate-Exam-Guide-August-2026.pdf',
    },
    {
      title: 'Documentazione di Databricks SQL',
      url: 'https://docs.databricks.com/aws/en/sql/',
    },
  ],
};
