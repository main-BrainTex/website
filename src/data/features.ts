// Elenco delle funzioni che il visitatore può scegliere in Il tuo progetto (solo versione completa, decisione 01/12/2026).
// Serve a capire quali funzioni sono ritenute primarie, per definire in seguito una versione di base e gli add-on.
// Bozza da far approvare a bt. Regole: nessuna distinzione tra funzioni pronte e in sviluppo, nessun prezzo,
// nessun dettaglio tecnico riservato. I codici restano stabili (finiscono nelle email dei riepiloghi).
import type { Lang } from '../i18n';

type L = Record<Lang, string>;

export interface FeatureGroup {
  id: string;
  name: L;
  features: { code: string; name: L }[];
}

const f = (code: string, it: string, en: string) => ({ code, name: { it, en } });

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: 'ispezione',
    name: { it: 'Ispezione', en: 'Inspection' },
    features: [
      f('I01', 'Ispezione del 100% del tessuto, in continuo', 'Continuous inspection of 100% of the fabric'),
      f('I02', 'Mappa di calore e difetti contornati', 'Heat map and outlined defects'),
      f('I03', 'Classi di difetto con i nomi del tuo reparto', 'Defect classes named the way your department names them'),
      f('I04', 'Distinzione tra difetto e variazione voluta del disegno', 'Telling a defect from an intended design variation'),
      f('I05', 'Apprendimento rapido dei nuovi articoli', 'Fast learning of new articles'),
      f('I06', 'Posizione e lunghezza di ogni difetto', 'Position and length of every defect'),
      f('I07', 'Riconoscimento dei difetti continui', 'Recognition of continuous defects'),
    ],
  },
  {
    id: 'tablet',
    name: { it: 'Tablet e operatore', en: 'Tablet and operator' },
    features: [
      f('T01', 'Segnalazioni sul tablet con la posizione del difetto in arrivo', 'Tablet alerts showing where the defect is coming'),
      f('T02', 'Luce di allerta e avviso sonoro per le categorie scelte', 'Alert light and sound for the chosen categories'),
      f('T03', 'Conferma, correzione e scarto delle segnalazioni, da cui BrainTex impara', 'Confirming, correcting and dismissing alerts, which BrainTex learns from'),
      f('T04', 'Commenti dell’operatore su difetti e pezze', 'Operator comments on defects and pieces'),
      f('T05', 'Filtri per vedere solo le categorie che interessano', 'Filters to see only the categories that matter'),
      f('T06', 'Tutorial e guide dentro l’app', 'Tutorials and guides inside the app'),
      f('T07', 'Segnalazione di un problema tecnico all’assistenza', 'Reporting a technical problem to support'),
    ],
  },
  {
    id: 'macchina',
    name: { it: 'Macchina e processo', en: 'Machine and process' },
    features: [
      f('M01', 'Avviso alla macchina o fermo sui difetti gravi', 'Machine alert or stop on serious defects'),
      f('M02', 'Allarmi su regole, come un difetto ripetuto in pochi metri', 'Rule-based alarms, such as a defect repeated within a few metres'),
      f('M03', 'Storico dei difetti per macchina, utile alla manutenzione', 'Defect history by machine, useful for maintenance'),
      f('M04', 'Relazione tra difetti e parametri di processo', 'Relating defects to process parameters'),
      f('M05', 'Segnalazione delle derive lente del processo', 'Flagging slow process drifts'),
    ],
  },
  {
    id: 'report',
    name: { it: 'Report e dati', en: 'Reports and data' },
    features: [
      f('R01', 'Report per pezza da consegnare', 'Piece report to deliver'),
      f('R02', 'Mappa digitale dei difetti della pezza', 'Digital defect map of the piece'),
      f('R03', 'Gemello digitale della pezza, navigabile metro per metro', 'Digital twin of the piece, browsable metre by metre'),
      f('R04', 'Salvataggio della pezza intera e archivio', 'Saving the whole piece, and an archive'),
      f('R05', 'Cruscotto che mette in relazione i dati di tutte le fasi', 'Dashboard relating the data of every stage'),
      f('R06', 'Indicazioni dell’AI nel report', 'AI suggestions in the report'),
      f('R07', 'Esportazione dei dati', 'Data export'),
    ],
  },
  {
    id: 'capitolato',
    name: { it: 'Capitolato e qualità', en: 'Specification and quality' },
    features: [
      f('Q01', 'Capitolato del cliente: gravità e regole per cliente', 'Customer specification: severity and rules per customer'),
      f('Q02', 'Più profili di capitolato, uno per cliente', 'Several specification profiles, one per customer'),
      f('Q03', 'Classificazione e declassamento secondo capitolato', 'Grading and downgrading according to the specification'),
      f('Q04', 'Approvazione digitale prima della spedizione', 'Digital approval before shipping'),
    ],
  },
  {
    id: 'integrazioni',
    name: { it: 'Integrazioni', en: 'Integrations' },
    features: [
      f('G01', 'Collegamento al gestionale (ERP o MES)', 'Connection to the ERP or MES'),
      f('G02', 'Anagrafica di pezze e ordini dal gestionale', 'Piece and order details from the management system'),
      f('G03', 'Interfaccia per altri sistemi aziendali', 'Interface for other company systems'),
    ],
  },
  {
    id: 'filiera',
    name: { it: 'Filiera', en: 'Supply chain' },
    features: [
      f('F01', 'Mappa dei difetti che viaggia con la pezza fino al confezionista', 'Defect map travelling with the piece to the garment maker'),
      f('F02', 'Mappe utili al taglio automatico', 'Maps useful for automatic cutting'),
      f('F03', 'Controllo in accettazione del tessuto ricevuto', 'Incoming inspection of received fabric'),
      f('F04', 'Valutazione dei fornitori con i dati di qualità', 'Assessing suppliers with quality data'),
    ],
  },
  {
    id: 'sostenibilita',
    name: { it: 'Sostenibilità', en: 'Sustainability' },
    features: [
      f('S01', 'Stima di acqua ed energia non sprecate', 'Estimate of water and energy not wasted'),
      f('S02', 'Dati utili per il passaporto digitale di prodotto', 'Data useful for the digital product passport'),
    ],
  },
  {
    id: 'assistenza',
    name: { it: 'Assistenza', en: 'Support' },
    features: [
      f('A01', 'Assistenza da remoto', 'Remote support'),
      f('A02', 'Formazione e affiancamento in reparto', 'Training and on-site coaching'),
      f('A03', 'Aggiornamenti dei modelli nel tempo', 'Model updates over time'),
    ],
  },
];
