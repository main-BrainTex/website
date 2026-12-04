// Domande del Configuratore (solo versione completa, decisione 04/12/2026): la base dell'analisi funzionale.
// Le usa il cliente prima del sopralluogo e BrainTex durante l'analisi, anche senza il cliente. Tutto facoltativo;
// solo dati del cliente e ruoli, mai nomi di persone né dettagli dell'hardware BrainTex. Bozza da far approvare a bt.
import type { Lang } from '../i18n';

type T = Record<Lang, string>;
const tx = (it: string, en: string): T => ({ it, en });
const opts = (it: string[], en: string[]) => ({ it, en });

/** `quick`: la domanda c'è anche nella versione rapida (le altre solo nell'analisi completa). */
export type Question = { quick?: true } & (
  | { id: string; kind: 'text' | 'area'; label: T; hint?: T }
  | { id: string; kind: 'number'; label: T; unit: T }
  | { id: string; kind: 'select' | 'checks'; label: T; options: Record<Lang, string[]> }
);

export interface QuestionGroup {
  legend: T;
  fields: Question[];
}

const TURNI = opts(['Un turno', 'Due turni', 'Tre turni', 'Ciclo continuo'], ['One shift', 'Two shifts', 'Three shifts', 'Continuous']);
const SINO = opts(['Sì', 'No', 'Da verificare'], ['Yes', 'No', 'To be checked']);

export const COMPANY: QuestionGroup[] = [
  {
    legend: tx('Chi siete', 'Who you are'),
    fields: [
      { id: 'nome', quick: true, kind: 'text', label: tx('Nome dell’azienda', 'Company name'), hint: tx('Facoltativo: dà il nome al file del progetto', 'Optional: it names the project file') },
      {
        id: 'attivita',
        quick: true,
        kind: 'select',
        label: tx('Attività principale', 'Main activity'),
        options: opts(
          ['Lanificio o ciclo completo', 'Tessitura', 'Maglificio', 'Tintoria e finissaggio', 'Controllo qualità conto terzi', 'Confezione o brand', 'Altro'],
          ['Vertical mill', 'Weaving', 'Knitting', 'Dyeing and finishing', 'Third-party quality control', 'Garment making or brand', 'Other'],
        ),
      },
      { id: 'stabilimenti', kind: 'number', label: tx('Stabilimenti', 'Plants'), unit: tx('', '') },
      { id: 'luogo', kind: 'text', label: tx('Dove si trovano', 'Where they are'), hint: tx('Città o zona', 'Town or area') },
      {
        id: 'persone',
        kind: 'select',
        label: tx('Persone in produzione', 'People in production'),
        options: opts(['Fino a 20', 'Da 21 a 50', 'Da 51 a 250', 'Oltre 250'], ['Up to 20', '21 to 50', '51 to 250', 'More than 250']),
      },
    ],
  },
  {
    legend: tx('La produzione', 'Production'),
    fields: [
      { id: 'articoli', kind: 'area', label: tx('Tessuti e articoli principali', 'Main fabrics and articles'), hint: tx('Fibre, armature, disegni, colori', 'Fibres, weaves, patterns, colours') },
      { id: 'turni', kind: 'select', label: tx('Turni', 'Shifts'), options: TURNI },
      {
        id: 'cambi',
        kind: 'select',
        label: tx('Quanto spesso cambiate articolo', 'How often you change article'),
        options: opts(['Raramente', 'Ogni settimana', 'Ogni giorno', 'Più volte al giorno'], ['Rarely', 'Every week', 'Every day', 'Several times a day']),
      },
      {
        id: 'clienti',
        kind: 'select',
        label: tx('A chi va il vostro tessuto', 'Who your fabric goes to'),
        options: opts(['Confezionisti e brand', 'Altre aziende della filiera', 'Entrambi'], ['Garment makers and brands', 'Other companies in the chain', 'Both']),
      },
    ],
  },
  {
    legend: tx('Come lavorate oggi', 'How you work today'),
    fields: [
      {
        id: 'registro',
        kind: 'select',
        label: tx('Dove annotate oggi i difetti', 'Where you record defects today'),
        options: opts(['Su carta', 'Su un foglio elettronico', 'Nel gestionale', 'Non li annotiamo', 'Altro'], ['On paper', 'In a spreadsheet', 'In the management system', 'We do not record them', 'Other']),
      },
      {
        id: 'codice',
        kind: 'select',
        label: tx('Come si riconosce una pezza', 'How a piece is identified'),
        options: opts(
          ['Codice scritto a mano', 'Etichetta con codice a barre o QR', 'Solo nel gestionale', 'Altro'],
          ['Handwritten code', 'Label with barcode or QR code', 'Only in the management system', 'Other'],
        ),
      },
      {
        id: 'report',
        kind: 'select',
        label: tx('Consegnate un report di qualità con la pezza?', 'Do you deliver a quality report with the piece?'),
        options: opts(['Sì, per ogni pezza', 'Solo su richiesta', 'No'], ['Yes, for every piece', 'Only on request', 'No']),
      },
    ],
  },
];

export const GOALS: QuestionGroup[] = [
  {
    legend: tx('Cosa vuoi ottenere', 'What you want to achieve'),
    fields: [
      { id: 'problema', quick: true, kind: 'area', label: tx('Il problema principale da risolvere', 'The main problem to solve') },
      {
        id: 'obiettivi',
        kind: 'checks',
        label: tx('Cosa ti aspetti', 'What you expect'),
        options: opts(
          ['Meno scarti e seconde scelte', 'Meno contestazioni', 'Un controllo più veloce', 'Dati e report per i clienti', 'Guasti visti prima', 'Meno fatica per chi controlla', 'Il sapere che resta in azienda', 'Dati utili per sostenibilità e norme'],
          ['Less waste and fewer seconds', 'Fewer claims', 'Faster inspection', 'Data and reports for customers', 'Faults seen earlier', 'Less strain for inspectors', 'Know-how that stays in the company', 'Data useful for sustainability and regulations'],
        ),
      },
    ],
  },
  {
    legend: tx('Chi e quando', 'Who and when'),
    fields: [
      {
        id: 'ruoli',
        kind: 'checks',
        label: tx('Chi è coinvolto', 'Who is involved'),
        options: opts(['Direzione', 'Qualità', 'Produzione', 'Manutenzione', 'Informatica', 'Acquisti', 'Commerciale'], ['Management', 'Quality', 'Production', 'Maintenance', 'IT', 'Purchasing', 'Sales']),
      },
      { id: 'decide', kind: 'text', label: tx('Chi decide', 'Who decides'), hint: tx('Il ruolo, non il nome', 'The role, not the name') },
      { id: 'referente', kind: 'text', label: tx('Chi segue il progetto', 'Who leads the project'), hint: tx('Il ruolo: per esempio responsabile qualità', 'The role: for example quality manager') },
      {
        id: 'percorso',
        kind: 'select',
        label: tx('Come vorresti partire', 'How you would like to start'),
        options: opts(
          ['Un sistema pilota, poi l’estensione', 'Alcune macchine insieme', 'Tutto il parco macchine', 'Ancora da capire'],
          ['One pilot system, then the roll-out', 'A few machines together', 'The whole machine fleet', 'Not sure yet'],
        ),
      },
      {
        id: 'partenza',
        quick: true,
        kind: 'select',
        label: tx('Quando vorresti partire', 'When you would like to start'),
        options: opts(['Entro tre mesi', 'Tra tre e sei mesi', 'Entro un anno', 'Ancora da capire'], ['Within three months', 'In three to six months', 'Within a year', 'Not sure yet']),
      },
      {
        id: 'budget',
        kind: 'select',
        label: tx('C’è già un budget?', 'Is there a budget already?'),
        options: opts(['Sì', 'In definizione', 'Non ancora'], ['Yes', 'Being defined', 'Not yet']),
      },
      { id: 'note', kind: 'area', label: tx('Altro che dovremmo sapere', 'Anything else we should know') },
    ],
  },
];

export const IT_NETWORK: QuestionGroup[] = [
  {
    legend: tx('Software', 'Software'),
    fields: [
      { id: 'erp', kind: 'text', label: tx('Gestionale (ERP)', 'Management system (ERP)'), hint: tx('Quale, se c’è', 'Which one, if any') },
      { id: 'mes', kind: 'text', label: tx('MES o software di produzione', 'MES or production software'), hint: tx('Quale, se c’è', 'Which one, if any') },
      {
        id: 'dati',
        kind: 'select',
        label: tx('Come vorresti usare i dati di BrainTex', 'How you would like to use BrainTex data'),
        options: opts(
          ['Nell’app e nei report', 'Esportati in file', 'Collegati al gestionale', 'Da valutare'],
          ['In the app and the reports', 'Exported as files', 'Connected to the management system', 'To be assessed'],
        ),
      },
    ],
  },
  {
    legend: tx('Rete e regole', 'Network and rules'),
    fields: [
      {
        id: 'rete',
        kind: 'select',
        label: tx('Rete in reparto', 'Network in the department'),
        options: opts(['Via cavo', 'Wi-Fi', 'Entrambe', 'Nessuna', 'Da verificare'], ['Cable', 'Wi-Fi', 'Both', 'None', 'To be checked']),
      },
      {
        id: 'internet',
        kind: 'select',
        label: tx('Internet dal reparto', 'Internet from the department'),
        options: opts(['Sì', 'Con le regole dell’IT', 'No', 'Da verificare'], ['Yes', 'Under IT rules', 'No', 'To be checked']),
      },
      {
        id: 'remoto',
        kind: 'select',
        label: tx('Assistenza da remoto', 'Remote support'),
        options: opts(['Consentita', 'Con regole da concordare', 'Non consentita', 'Da verificare'], ['Allowed', 'With rules to agree', 'Not allowed', 'To be checked']),
      },
      { id: 'itref', kind: 'text', label: tx('Chi segue l’informatica', 'Who looks after IT'), hint: tx('Il ruolo, interno o fornitore esterno', 'The role, in-house or external supplier') },
      { id: 'vincoli', kind: 'area', label: tx('Regole o vincoli dell’IT', 'IT rules or constraints'), hint: tx('Per esempio reti separate, accessi, sicurezza', 'For example separate networks, access, security') },
    ],
  },
];

export const INSTALL: QuestionGroup[] = [
  {
    legend: tx('Lo spazio', 'The space'),
    fields: [
      { id: 'spazio', kind: 'select', label: tx('C’è spazio sopra o vicino al tessuto per un’unità di ispezione?', 'Is there room above or near the fabric for an inspection unit?'), options: SINO },
      { id: 'corrente', kind: 'select', label: tx('Presa di corrente vicino alla macchina', 'Power socket near the machine'), options: SINO },
      {
        id: 'ambiente',
        kind: 'checks',
        label: tx('Il reparto è', 'The department is'),
        options: opts(['Polveroso', 'Umido', 'Molto caldo', 'Soggetto a forti vibrazioni'], ['Dusty', 'Humid', 'Very hot', 'Subject to strong vibration']),
      },
    ],
  },
  {
    legend: tx('L’installazione', 'Installation'),
    fields: [
      {
        id: 'fermo',
        kind: 'select',
        label: tx('Quando si può fermare la macchina per installare', 'When the machine can be stopped for installation'),
        options: opts(['In un fine settimana', 'In un turno libero', 'Durante le ferie', 'Da concordare'], ['At a weekend', 'In a free shift', 'During the holidays', 'To be agreed']),
      },
      { id: 'accesso', kind: 'area', label: tx('Accesso e sicurezza in reparto', 'Access and safety in the department'), hint: tx('Per esempio corsi, dispositivi di protezione, orari, permessi', 'For example training, protective equipment, hours, permits') },
      { id: 'altro', kind: 'area', label: tx('Altro sul reparto', 'Anything else about the department') },
    ],
  },
];

/** Una scheda per ogni sistema da valutare (come il one pager di analisi funzionale: per sistema, non per stabilimento). */
export const SYSTEM_FIELDS: Question[] = [
  {
    id: 'ruolo',
    kind: 'select',
    label: tx('In questo progetto', 'In this project'),
    options: opts(['Pilota', 'Estensione', 'Da decidere'], ['Pilot', 'Roll-out', 'To be decided']),
  },
  { id: 'macchina', kind: 'text', label: tx('Macchina', 'Machine'), hint: tx('Per esempio: telaio 12, marca e modello', 'For example: loom 12, make and model') },
  { id: 'tempo', kind: 'text', label: tx('Quanto lavora la macchina', 'How long the machine runs'), hint: tx('Ore al giorno, giorni alla settimana', 'Hours a day, days a week') },
  { id: 'cambio', kind: 'area', label: tx('Come avviene il cambio pezza', 'How a piece change happens') },
  { id: 'operatore', kind: 'area', label: tx('Cosa fa oggi l’operatore', 'What the operator does today') },
  { id: 'eccezioni', kind: 'area', label: tx('Eccezioni', 'Exceptions'), hint: tx('Giunte, campionature, articoli speciali, fermi', 'Joins, samples, special articles, stops') },
  { id: 'dopo', kind: 'text', label: tx('Dove va la pezza dopo', 'Where the piece goes next') },
  { id: 'traccia', kind: 'text', label: tx('Dove resta traccia della pezza', 'Where the piece is recorded'), hint: tx('Carta, foglio elettronico, gestionale', 'Paper, spreadsheet, management system') },
  { id: 'note', kind: 'area', label: tx('Note', 'Notes') },
];

export const SEVERITY = opts(['Lieve', 'Media', 'Grave', 'Da fermare la macchina'], ['Minor', 'Medium', 'Major', 'Stop the machine']);

/** Le fasi in cui può lavorare un sistema (le stesse del parco macchine). */
export const SYSTEM_PHASES = opts(
  ['Tessitura a telaio', 'Maglieria', 'Controllo del greggio', 'Finissaggio (rameuse, lavaggio)', 'Controllo finito in specola', 'Controllo in accettazione'],
  ['Loom weaving', 'Knitting', 'Greige inspection', 'Finishing (stenter, washing)', 'Final inspection', 'Incoming inspection'],
);
