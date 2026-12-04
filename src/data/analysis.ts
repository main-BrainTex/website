// Domande del Configuratore (solo versione completa, decisione 04/12/2026): la base dell'analisi funzionale.
// Le usa il cliente prima del sopralluogo e BrainTex durante l'analisi, anche senza il cliente. Tutto facoltativo e
// anonimo (decisione 04/12/2026): nessun nome, né dell'azienda né delle persone (solo ruoli), e nessun dettaglio
// dell'hardware BrainTex. Bozza da far approvare a bt.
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
const RUOLI = opts(
  ['Titolare o direzione generale', 'Direzione di stabilimento', 'Responsabile qualità', 'Responsabile produzione', 'Informatica', 'Più persone insieme', 'Ancora da capire'],
  ['Owner or general management', 'Plant management', 'Quality manager', 'Production manager', 'IT', 'Several people together', 'Not clear yet'],
);
const SOFTWARE = opts(['Sì, un prodotto di mercato', 'Sì, sviluppato su misura', 'No', 'Non so'], ['Yes, an off-the-shelf product', 'Yes, custom-built', 'No', 'Don’t know']);

export const COMPANY: QuestionGroup[] = [
  {
    legend: tx('Chi siete', 'Who you are'),
    fields: [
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
      {
        id: 'stabilimenti',
        kind: 'select',
        label: tx('Stabilimenti', 'Plants'),
        options: opts(['Uno', 'Due o tre', 'Più di tre'], ['One', 'Two or three', 'More than three']),
      },
      {
        id: 'luogo',
        kind: 'select',
        label: tx('Dove si trova lo stabilimento principale', 'Where the main plant is'),
        options: opts(
          ['Piemonte', 'Lombardia', 'Veneto', 'Toscana', 'Emilia-Romagna', 'Altra regione italiana', 'Estero'],
          ['Piedmont', 'Lombardy', 'Veneto', 'Tuscany', 'Emilia-Romagna', 'Another Italian region', 'Abroad'],
        ),
      },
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
      {
        id: 'fibre',
        kind: 'checks',
        label: tx('Fibre che lavorate', 'Fibres you work with'),
        options: opts(['Lana', 'Cotone', 'Lino', 'Seta', 'Sintetiche', 'Miste'], ['Wool', 'Cotton', 'Linen', 'Silk', 'Synthetic', 'Blends']),
      },
      {
        id: 'tessuti',
        kind: 'checks',
        label: tx('Che tessuti fate', 'What fabrics you make'),
        options: opts(
          ['Tinta unita', 'Rigati e quadri', 'Jacquard e disegni complessi', 'Stampati', 'Maglia', 'Tessuti tecnici'],
          ['Plain colours', 'Stripes and checks', 'Jacquard and complex patterns', 'Prints', 'Knitwear', 'Technical fabrics'],
        ),
      },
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
      {
        id: 'problema',
        quick: true,
        kind: 'select',
        label: tx('Il problema principale da risolvere', 'The main problem to solve'),
        options: opts(
          ['Troppi scarti e seconde scelte', 'Contestazioni dei clienti', 'Controllo lento o costoso', 'Difetti scoperti troppo tardi', 'Pochi dati sulla qualità', 'Fatica di chi controlla, difficile trovare persone', 'Altro'],
          ['Too much waste and too many seconds', 'Customer claims', 'Slow or costly inspection', 'Defects found too late', 'Little quality data', 'Strain on inspectors, hard to find people', 'Other'],
        ),
      },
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
    legend: tx('Persone e perimetro', 'People and scope'),
    fields: [
      {
        id: 'ruoli',
        kind: 'checks',
        label: tx('Chi è coinvolto', 'Who is involved'),
        options: opts(['Direzione', 'Qualità', 'Produzione', 'Manutenzione', 'Informatica', 'Acquisti', 'Commerciale'], ['Management', 'Quality', 'Production', 'Maintenance', 'IT', 'Purchasing', 'Sales']),
      },
      { id: 'decide', kind: 'select', label: tx('Chi decide', 'Who decides'), options: RUOLI },
      { id: 'referente', kind: 'select', label: tx('Chi seguirebbe il progetto', 'Who would lead the project'), options: RUOLI },
      {
        id: 'percorso',
        kind: 'select',
        label: tx('Su quante macchine vorresti valutarlo', 'On how many machines you would like to assess it'),
        options: opts(['Una macchina', 'Alcune macchine', 'Tutto il parco macchine', 'Ancora da capire'], ['One machine', 'A few machines', 'The whole machine fleet', 'Not sure yet']),
      },
      { id: 'note', kind: 'area', label: tx('Altro che dovremmo sapere', 'Anything else we should know') },
    ],
  },
];

export const IT_NETWORK: QuestionGroup[] = [
  {
    legend: tx('Software', 'Software'),
    fields: [
      { id: 'erp', kind: 'select', label: tx('Avete un gestionale (ERP)?', 'Do you have a management system (ERP)?'), options: SOFTWARE },
      { id: 'mes', kind: 'select', label: tx('Avete un MES o un software di produzione?', 'Do you have a MES or production software?'), options: SOFTWARE },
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
      {
        id: 'itref',
        kind: 'select',
        label: tx('Chi segue l’informatica', 'Who looks after IT'),
        options: opts(['Personale interno', 'Un fornitore esterno', 'Entrambi', 'Nessuno in particolare'], ['In-house staff', 'An external supplier', 'Both', 'No one in particular']),
      },
      {
        id: 'vincoli',
        kind: 'checks',
        label: tx('Regole dell’IT', 'IT rules'),
        options: opts(
          ['Rete di produzione separata', 'Ogni dispositivo va approvato', 'Accesso da remoto solo con gli strumenti dell’IT', 'Niente servizi in cloud', 'Nessuna regola particolare'],
          ['Separate production network', 'Every device must be approved', 'Remote access only with IT’s tools', 'No cloud services', 'No particular rules'],
        ),
      },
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
      {
        id: 'accesso',
        kind: 'checks',
        label: tx('Per entrare in reparto servono', 'To enter the department you need'),
        options: opts(
          ['Un corso di sicurezza in azienda', 'Dispositivi di protezione', 'Orari concordati', 'Permessi di lavoro', 'L’accompagnamento di una persona interna'],
          ['A company safety course', 'Protective equipment', 'Agreed hours', 'Work permits', 'An in-house escort'],
        ),
      },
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
  { id: 'macchina', kind: 'text', label: tx('Un nome per riconoscerla', 'A name to recognise it'), hint: tx('Per esempio: telaio 12', 'For example: loom 12') },
  { id: 'tempo', kind: 'select', label: tx('Quanto lavora la macchina', 'How long the machine runs'), options: TURNI },
  {
    id: 'cambio',
    kind: 'select',
    label: tx('Il cambio pezza', 'The piece change'),
    options: opts(['A macchina ferma', 'Al volo, senza fermare', 'Automatico', 'Non so'], ['With the machine stopped', 'On the fly, without stopping', 'Automatic', 'Don’t know']),
  },
  {
    id: 'operatore',
    kind: 'select',
    label: tx('Cosa fa oggi l’operatore', 'What the operator does today'),
    options: opts(
      ['Guarda il tessuto in continuo', 'Controlla a campione', 'Segue più macchine', 'Nessuno sta in macchina'],
      ['Watches the fabric continuously', 'Checks by sampling', 'Looks after several machines', 'No one stays at the machine'],
    ),
  },
  {
    id: 'eccezioni',
    kind: 'select',
    label: tx('Giunte, campionature, articoli speciali, fermi', 'Joins, samples, special articles, stops'),
    options: opts(['Rari', 'Ogni settimana', 'Ogni giorno', 'Più volte al giorno'], ['Rare', 'Every week', 'Every day', 'Several times a day']),
  },
  {
    id: 'dopo',
    kind: 'select',
    label: tx('Dove va la pezza dopo', 'Where the piece goes next'),
    options: opts(
      ['Al controllo del greggio', 'Al rammendo', 'In tintoria e finissaggio', 'Al controllo finito', 'In magazzino', 'Al cliente', 'Altro'],
      ['To greige inspection', 'To mending', 'To dyeing and finishing', 'To final inspection', 'To the warehouse', 'To the customer', 'Other'],
    ),
  },
  {
    id: 'traccia',
    kind: 'select',
    label: tx('Dove resta traccia della pezza', 'Where the piece is recorded'),
    options: opts(['Su carta', 'Su un foglio elettronico', 'Nel gestionale', 'Da nessuna parte'], ['On paper', 'In a spreadsheet', 'In the management system', 'Nowhere']),
  },
  { id: 'note', kind: 'area', label: tx('Note', 'Notes') },
];

export const SEVERITY = opts(['Lieve', 'Media', 'Grave', 'Da fermare la macchina'], ['Minor', 'Medium', 'Major', 'Stop the machine']);

/** Le fasi in cui può lavorare un sistema (le stesse del parco macchine). */
export const SYSTEM_PHASES = opts(
  ['Tessitura a telaio', 'Maglieria', 'Controllo del greggio', 'Finissaggio (rameuse, lavaggio)', 'Controllo finito in specola', 'Controllo in accettazione'],
  ['Loom weaving', 'Knitting', 'Greige inspection', 'Finishing (stenter, washing)', 'Final inspection', 'Incoming inspection'],
);
