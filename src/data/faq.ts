// Domande frequenti: alimentano la pagina FAQ e l'assistente presente in tutte le pagine.
// Solo fatti già approvati (vedi CLAUDE.md): niente prezzi, tempi di consegna, clienti o dettagli tecnici riservati.
import { IS_FULL_EDITION, STATS } from '../config';
import type { Lang, RouteKey } from '../i18n';

type T = Record<Lang, string>;
const tx = (it: string, en: string): T => ({ it, en });

export const FAQ_GROUPS = {
  sistema: tx('Il sistema', 'The system'),
  progetto: tx('Installazione e assistenza', 'Installation and support'),
  dati: tx('Dati', 'Data'),
  collaborare: tx('Collaborare con noi', 'Working with us'),
};
export type FaqGroup = keyof typeof FAQ_GROUPS;

export interface Faq {
  id: string;
  group: FaqGroup;
  q: T;
  a: T;
  /** Parole in più che l'assistente usa per trovare la risposta (sinonimi, modi di chiedere). */
  keys: T;
  /** Pagina da suggerire insieme alla risposta. */
  link?: RouteKey;
  /** Solo nella versione completa (area riservata). */
  fullOnly?: boolean;
  /** Solo nella versione pubblica: parla a pubblici che passano dal sito pubblico (candidati, agenti, fornitori, investitori, progetti). */
  publicOnly?: boolean;
}

const minutes = STATS.minutesToLearnFabric;
const speed = STATS.speedVsManual;

const ALL_FAQS: Faq[] = [
  {
    id: 'cosa-fa',
    group: 'sistema',
    q: tx('Che cosa fa BrainTex?', 'What does BrainTex do?'),
    a: tx(
      'BrainTex guarda il tessuto mentre avanza sulle tue macchine, riconosce i difetti con l’intelligenza artificiale e ti avvisa subito. Per ogni pezza prepara la mappa dei difetti e il report.',
      'BrainTex watches the fabric as it runs on your machines, recognises defects with artificial intelligence and alerts you straight away. For every piece it prepares the defect map and the report.',
    ),
    keys: tx('funziona come cos è controllo qualità ispezione', 'how works what is quality control inspection'),
    link: 'product',
  },
  {
    id: 'macchine',
    group: 'sistema',
    q: tx('Su quali macchine e in quali fasi si usa?', 'On which machines and at which stages is it used?'),
    a: tx(
      'Si monta sulle macchine che hai già, lungo la filiera: tessitura (telai e maglieria), controllo del greggio, finissaggio (per esempio rameuse e lavaggio), controllo finito in specola e controllo in accettazione per chi riceve il tessuto. Valutiamo insieme dove porta più valore nella tua produzione.',
      'It fits the machines you already have, along the supply chain: weaving (looms and knitting), greige inspection, finishing (for example stenters and washing), final inspection and incoming inspection for those who receive the fabric. Together we assess where it adds the most value in your production.',
    ),
    keys: tx('telaio maglieria rameuse lavaggio specola greggio finissaggio tintoria accettazione arrivo ingresso montare installare', 'loom knitting stenter washing greige finishing dyeing incoming receiving fit mount install'),
    link: 'product',
  },
  {
    id: 'operatore',
    group: 'sistema',
    q: tx('Sostituisce l’operatore?', 'Does it replace the operator?'),
    a: tx(
      'No. BrainTex segnala, l’operatore decide: conferma o scarta ogni segnalazione e il sistema impara da quelle scelte. Toglie fatica, non toglie il mestiere.',
      'No. BrainTex flags, the operator decides: they confirm or dismiss each alert and the system learns from those choices. It takes away strain, not the craft.',
    ),
    keys: tx('persone lavoro sostituire personale controllore addetto', 'people jobs replace staff inspector worker'),
  },
  {
    id: 'operatori-valutati',
    group: 'sistema',
    q: tx('BrainTex controlla o valuta il lavoro degli operatori?', 'Does BrainTex monitor or assess the operators’ work?'),
    a: tx(
      'No. BrainTex misura le prestazioni del sistema e del processo, mai quelle delle persone. Le conferme e le correzioni degli operatori servono solo a insegnargli il tuo tessuto.',
      'No. BrainTex measures the performance of the system and the process, never that of people. Operators’ confirmations and corrections only serve to teach it your fabric.',
    ),
    keys: tx('controllo dipendenti valutazione persone sorveglianza sindacato privacy operatori', 'employee monitoring assessment people surveillance union privacy operators'),
  },
  {
    id: 'facile',
    group: 'sistema',
    q: tx('È difficile da usare in reparto?', 'Is it hard to use on the shop floor?'),
    a: tx(
      'L’app del tablet è pensata per il reparto, con brevi tutorial al suo interno. Nei primi turni affianchiamo chi la usa, in presenza e da remoto.',
      'The tablet app is designed for the shop floor, with short tutorials built in. In the first shifts we work alongside the people using it, on site and remotely.',
    ),
    keys: tx('facile uso app tablet formazione imparare semplice tutorial', 'easy use app tablet training learn simple tutorial'),
  },
  {
    id: 'nuovo-articolo',
    group: 'sistema',
    q: tx('Quanto ci mette a imparare un nuovo articolo?', 'How long does it take to learn a new article?'),
    a: tx(
      `Meno di ${minutes} minuti, senza raccogliere grandi quantità di immagini: va bene anche per lotti piccoli e sempre diversi.`,
      `Less than ${minutes} minutes, without collecting large amounts of images: it suits small, ever-changing lots too.`,
    ),
    keys: tx('tempo addestramento articoli nuovi cambio tessuto lotti dataset', 'time training new articles fabric change lots dataset'),
  },
  {
    id: 'disegni',
    group: 'sistema',
    q: tx('Funziona anche su disegni complessi?', 'Does it work on complex patterns too?'),
    a: tx(
      'Sì. BrainTex distingue un difetto da una variazione voluta del disegno o della struttura, ne indica classe e gravità ed evita allarmi inutili.',
      'Yes. BrainTex tells a defect apart from an intended variation of pattern or structure, indicates its class and severity and avoids needless alarms.',
    ),
    keys: tx('fantasia jacquard righe quadri struttura falsi allarmi', 'jacquard stripes checks structure false alarms'),
  },
  {
    id: 'capitolato',
    group: 'sistema',
    q: tx('Segue il capitolato dei miei clienti?', 'Does it follow my customers’ specifications?'),
    a: tx(
      'Sì. Quali difetti cercare, come chiamarli e quanto pesano lo decidi tu: classi e gravità seguono il tuo capitolato e quello dei tuoi clienti, con i nomi del tuo reparto.',
      'Yes. Which defects to look for, what to call them and how much they weigh is your call: classes and severity follow your specifications and your customers’, with the names your department uses.',
    ),
    keys: tx('capitolato classi gravità bonifiche punti tolleranze nomi difetti cliente', 'specification classes severity points tolerances defect names customer'),
    link: 'glossary',
  },
  {
    id: 'macchina',
    group: 'sistema',
    q: tx('Può dialogare con la macchina?', 'Can it talk to the machine?'),
    a: tx(
      'Sì: si sincronizza con l’avanzamento del tessuto e, quando serve, avvisa o ferma la macchina. Come farlo su ogni macchina lo decidiamo insieme nell’analisi funzionale.',
      'Yes: it syncs with the fabric’s progress and, when needed, alerts or stops the machine. How to do it on each machine is decided together in the functional analysis.',
    ),
    keys: tx('fermo macchina stop segnale telaio sincronizzazione allarme guasto', 'machine stop signal loom sync alarm fault'),
  },
  {
    id: 'velocita',
    group: 'sistema',
    q: tx('Quanto è veloce?', 'How fast is it?'),
    a: tx(
      `L’ispezione procede a circa ${speed.toLocaleString('it-IT')} volte il controllo manuale, fino a ${STATS.maxSpeedMps} m/s, con la stessa attenzione dal primo all’ultimo metro.`,
      `Inspection runs at about ${speed.toLocaleString('en-GB')} times manual inspection, up to ${STATS.maxSpeedMps} m/s, with the same attention from the first metre to the last.`,
    ),
    keys: tx('velocità metri al secondo rapido produttività', 'speed metres per second fast productivity'),
  },
  {
    id: 'avvisi',
    fullOnly: true,
    group: 'sistema',
    q: tx('Come avvisa quando trova un difetto?', 'How does it alert you when it finds a defect?'),
    a: tx(
      'Sul tablet dell’operatore o con un segnale luminoso, in tempo reale. Puoi scegliere, classe per classe, cosa mostrare, cosa solo registrare e cosa deve far scattare un allarme o fermare la macchina.',
      'On the operator’s tablet or with a light signal, in real time. Class by class, you choose what to show, what to only record and what should trigger an alarm or stop the machine.',
    ),
    keys: tx('allarme tablet luce fermo macchina segnalazione notifica', 'alarm tablet light stop machine alert notification'),
  },
  {
    id: 'consumo',
    group: 'sistema',
    q: tx('Quanta energia consuma?', 'How much energy does it use?'),
    a: tx(`Circa ${STATS.powerWatts} W: un consumo contenuto.`, `About ${STATS.powerWatts} W: a modest consumption.`),
    keys: tx('consumo elettrico watt corrente energia', 'power consumption watt electricity energy'),
  },
  {
    id: 'confezionisti',
    group: 'sistema',
    q: tx('Sono un confezionista: a cosa mi serve?', 'I am a garment maker: what is it for?'),
    a: tx(
      'Al controllo in accettazione: ogni pezza verificata all’arrivo, prima di stenderla e tagliarla, con la mappa dei difetti utile al taglio. Più resa dal tessuto, meno scarti e contestazioni documentate al fornitore.',
      'For incoming inspection: every piece checked on arrival, before spreading and cutting, with a defect map useful for cutting. Better fabric yield, less waste and documented claims to the supplier.',
    ),
    keys: tx('confezione brand taglio accettazione arrivo fornitore tessuto resa', 'garment brand cutting incoming arrival supplier fabric yield'),
    link: 'product',
  },
  {
    id: 'conto-terzi',
    group: 'sistema',
    q: tx('Faccio controllo qualità conto terzi: cosa cambia per me?', 'I run third-party quality control: what changes for me?'),
    a: tx(
      'BrainTex lavora accanto ai tuoi operatori in specola: meno fatica per chi controlla, un’ispezione circa 2,5 volte più veloce di quella manuale, più metri con le stesse persone e un report per ogni committente.',
      'BrainTex works alongside your operators at the inspection frame: less strain for inspectors, inspection about 2.5 times faster than manual, more metres with the same people and a report for every client.',
    ),
    keys: tx('conto terzi controllo specola committente capacità servizio', 'third party inspection frame client capacity service'),
    link: 'product',
  },
  {
    id: 'costo',
    group: 'progetto',
    q: tx('Quanto costa?', 'How much does it cost?'),
    a: tx(
      'Dipende dalla tua produzione: macchine, fasi e articoli. Lo valutiamo insieme nell’analisi di fattibilità, dopo aver visto il tuo reparto. Scrivici per iniziare.',
      'It depends on your production: machines, stages and articles. We assess it together in the feasibility study, after seeing your department. Write to us to get started.',
    ),
    keys: tx('prezzo preventivo offerta costi investimento listino', 'price quote offer costs investment'),
    link: 'contact',
  },
  {
    id: 'prova',
    group: 'progetto',
    q: tx('Si può fare una prova sul nostro tessuto?', 'Can we run a trial on our fabric?'),
    a: tx(
      'Non facciamo prove di pochi giorni: BrainTex migliora nel tempo, imparando dalle conferme e dalle correzioni dei tuoi operatori, e qualche giorno non basterebbe a mostrarne il valore. Si parte dall’analisi di fattibilità; in una demo ti mostriamo il sistema al lavoro.',
      'We do not run trials of a few days: BrainTex improves over time, learning from your operators’ confirmations and corrections, and a few days would not be enough to show its value. We start from the feasibility study; in a demo we show you the system at work.',
    ),
    keys: tx('prova test demo campione provare tessuto periodo gratuito', 'trial test demo sample try fabric free period'),
    link: 'contact',
  },
  {
    id: 'come-si-parte',
    group: 'progetto',
    q: tx('Come si svolge l’installazione?', 'How does installation work?'),
    a: tx(
      'Si parte da un’analisi di fattibilità con sopralluogo, poi progettazione e analisi funzionale, quindi installazione e attivazione sulle tue macchine. I tempi li definiamo insieme, anche in base al luogo.',
      'It starts with a feasibility study and a site visit, then design and functional analysis, then installation and activation on your machines. We set the timing together, also depending on the location.',
    ),
    keys: tx('installazione tempi sopralluogo fattibilità avvio quanto tempo progetto fasi', 'installation timing site visit feasibility start how long project phases'),
    link: 'product',
  },
  {
    id: 'assistenza',
    group: 'progetto',
    q: tx('Che assistenza c’è dopo l’installazione?', 'What support is there after installation?'),
    a: tx(
      'Onboarding in reparto, in presenza e da remoto, con affiancamento a chi lavora. Poi restiamo in contatto: ogni spunto tuo e dei tuoi operatori viene preso in considerazione.',
      'Onboarding on the shop floor, on site and remotely, working alongside your people. Then we stay in touch: every suggestion from you and your operators is taken into account.',
    ),
    keys: tx('supporto formazione onboarding affiancamento manutenzione aiuto remoto', 'help training onboarding maintenance remote support'),
  },
  {
    id: 'sopralluogo',
    fullOnly: true,
    group: 'progetto',
    q: tx('Cosa serve da parte nostra per il sopralluogo?', 'What do you need from us for the site visit?'),
    a: tx(
      'Un referente, l’accesso al reparto e qualche informazione su macchine, articoli e turni. Puoi prepararle nel Configuratore: quello che sai lo scrivi, il resto lo vediamo insieme.',
      'A contact person, access to the department and some information on machines, articles and shifts. You can prepare it in the Configurator: write what you know, we will see the rest together.',
    ),
    keys: tx('sopralluogo preparare informazioni referente reparto analisi funzionale configuratore', 'site visit prepare information contact department functional analysis configurator'),
    link: 'configurator',
  },
  {
    id: 'pilota',
    fullOnly: true,
    group: 'progetto',
    q: tx('Come si valuta il pilota?', 'How is the pilot assessed?'),
    a: tx(
      'Con metriche concordate: si parte dai tuoi numeri di oggi e si fissano gli obiettivi, poi a ogni stato di avanzamento li rivediamo insieme. Misurano il processo e il sistema, mai le persone. Puoi prepararle nel Calcolatore, andando più a fondo.',
      'With agreed metrics: we start from today’s figures and set the targets, then review them together at every progress review. They measure the process and the system, never people. You can prepare them in the Calculator, going deeper.',
    ),
    keys: tx('pilota sal stato avanzamento metriche obiettivi kpi valutazione risultati', 'pilot progress review metrics targets kpi assessment results'),
    link: 'calculator',
  },
  {
    id: 'calcolatore',
    fullOnly: true,
    group: 'progetto',
    q: tx('Nel Calcolatore ci sono i vostri prezzi?', 'Does the Calculator contain your prices?'),
    a: tx(
      'No. I costi li inserisci tu, oppure li inseriamo insieme dopo il preventivo; il resto parte dai tuoi numeri e dai miglioramenti che ti aspetti. È una stima indicativa, non un’offerta.',
      'No. You enter the costs, or we enter them together after the quotation; the rest starts from your figures and the improvements you expect. It is an indicative estimate, not an offer.',
    ),
    keys: tx('calcolatore prezzi costi investimento rientro cinque anni stima', 'calculator prices costs investment payback five years estimate'),
    link: 'calculator',
  },
  {
    id: 'salvare',
    fullOnly: true,
    group: 'progetto',
    q: tx('Posso salvare quello che ho inserito e riprenderlo dopo?', 'Can I save what I entered and pick it up later?'),
    a: tx(
      'Sì. Resta in questo browser anche se chiudi la pagina, e con “Salva il progetto” lo scarichi in un file da riaprire quando vuoi, anche su un altro computer. A noi non arriva nulla finché non ce lo mandi tu.',
      'Yes. It stays in this browser even if you close the page, and with “Save the project” you download it as a file to reopen whenever you like, even on another computer. Nothing reaches us until you send it.',
    ),
    keys: tx('salvare file progetto riprendere memoria browser riaprire condividere', 'save file project resume memory browser reopen share'),
    link: 'configurator',
  },
  {
    id: 'su-misura',
    group: 'progetto',
    q: tx('Fate progetti su misura?', 'Do you build custom projects?'),
    a: tx(
      'Di solito no. Se però la tua esigenza è in linea con la nostra visione, possiamo valutarla e proporti un’analisi di fattibilità.',
      'Not usually. But if your need fits our vision, we can assess it and offer you a feasibility study.',
    ),
    keys: tx('personalizzato ad hoc speciale esigenza particolare', 'custom bespoke special particular need'),
    link: 'contact',
  },
  {
    id: 'gestionali',
    group: 'progetto',
    q: tx('Si collega al gestionale, all’ERP o al MES?', 'Does it connect to the ERP or MES?'),
    a: tx(
      'I dati di ispezione possono arrivare ai sistemi che usi già: le modalità le definiamo insieme in fase di progetto. Se sei una software house, possiamo lavorarci insieme.',
      'Inspection data can reach the systems you already use: we define how together during the project. If you are a software house, we can work on it together.',
    ),
    keys: tx('erp mes gestionale integrazione software dati collegamento api', 'erp mes integration software data connection api'),
    link: 'partners',
  },
  {
    id: 'proprieta-dati',
    group: 'dati',
    q: tx('A chi appartengono i dati e le immagini?', 'Who owns the data and images?'),
    a: tx(
      'I modelli sono addestrati per ogni singolo cliente e non vengono usati per altre aziende; il trattamento di immagini e dati è definito nel contratto.',
      'Models are trained for each individual customer and are not used for other companies; the handling of images and data is set out in the contract.',
    ),
    keys: tx('proprietà riservatezza privacy immagini modelli sicurezza concorrenti', 'ownership confidentiality privacy images models security competitors'),
  },
  {
    id: 'sostenibilita',
    group: 'dati',
    q: tx('Aiuta con la sostenibilità e il passaporto digitale di prodotto?', 'Does it help with sustainability and the digital product passport?'),
    a: tx(
      'Fermando i difetti prima si sprecano meno tessuto, acqua, energia e prodotti chimici. E i dati di ogni pezza sono utili per il passaporto digitale di prodotto (ESPR) e le regole PEFCR.',
      'Stopping defects earlier wastes less fabric, water, energy and chemicals. And each piece’s data are useful for the digital product passport (ESPR) and the PEFCR rules.',
    ),
    keys: tx('sostenibilità ambiente acqua energia passaporto digitale espr pefcr esg co2', 'sustainability environment water energy digital passport espr pefcr esg co2'),
    link: 'sustainability',
  },
  {
    id: 'brevetto',
    group: 'sistema',
    q: tx('La tecnologia è protetta?', 'Is the technology protected?'),
    a: tx('Sì: la tecnologia BrainTex è protetta da una domanda di brevetto depositata.', 'Yes: BrainTex technology is protected by a filed patent application.'),
    keys: tx('brevetto proprietà intellettuale protezione tecnologia', 'patent intellectual property protection technology'),
  },
  {
    id: 'report',
    fullOnly: true,
    group: 'dati',
    q: tx('Cosa ricevo per ogni pezza?', 'What do I get for each piece?'),
    a: tx(
      'La mappa digitale dei difetti e un report con anagrafica, misure, elenco dei difetti con le immagini, i commenti dell’operatore e le indicazioni dell’intelligenza artificiale. Nella pagina Prodotto trovi un esempio.',
      'The digital defect map and a report with piece record, measurements, list of defects with images, operator comments and AI insights. You can see an example on the Product page.',
    ),
    keys: tx('report mappa pezza documento contestazione tracciabilità cruscotto', 'report map piece document dispute traceability dashboard'),
    link: 'product',
  },
  {
    id: 'progetti',
    group: 'collaborare',
    publicOnly: true,
    q: tx('Posso proporvi un bando o un progetto di co-sviluppo?', 'Can I propose a funding call or a co-development project?'),
    a: tx(
      'Sì. Usa il modulo di contatto scegliendo “Proposta di progetto”: valutiamo ogni proposta in linea con la nostra visione. Per i bandi indicaci la scadenza.',
      'Yes. Use the contact form and choose “Project proposal”: we assess every proposal that fits our vision. For funding calls, let us know the deadline.',
    ),
    keys: tx('bando finanziamento ricerca università partenariato cosviluppo progetto', 'funding call grant research university partnership codevelopment project'),
    link: 'partners',
  },
  {
    id: 'lavoro',
    group: 'collaborare',
    publicOnly: true,
    q: tx('Come posso candidarmi?', 'How can I apply for a job?'),
    a: tx(
      'Le posizioni aperte sono nella pagina Lavora con noi. Anche se non ce ne sono, la candidatura spontanea è sempre benvenuta.',
      'Open positions are on the Careers page. Even when there are none, spontaneous applications are always welcome.',
    ),
    keys: tx('lavoro candidatura curriculum cv posizioni stage assunzioni', 'job application cv resume positions internship hiring'),
    link: 'careers',
  },
  {
    id: 'agenti-fornitori',
    group: 'collaborare',
    publicOnly: true,
    q: tx('Sono un agente o un fornitore: come vi contatto?', 'I am an agent or a supplier: how do I contact you?'),
    a: tx(
      'Dal modulo di contatto, scegliendo “Agente di commercio” o “Fornitore”: ti chiediamo solo le informazioni che servono per valutare la proposta.',
      'Through the contact form, choosing “Sales agent” or “Supplier”: we only ask for the information we need to assess your proposal.',
    ),
    keys: tx('agente rappresentante fornitore fornitura mandato vendita', 'agent representative supplier supply mandate sales'),
    link: 'contact',
  },
  {
    id: 'investitori',
    group: 'collaborare',
    publicOnly: true,
    q: tx('Sono un investitore: dove trovo più informazioni?', 'I am an investor: where can I find out more?'),
    a: tx(
      'Nella pagina Investitori trovi la nostra visione. La presentazione per investitori la mandiamo su richiesta, e possiamo fissare una call.',
      'The Investors page sets out our vision. We send the investor presentation on request, and we can book a call.',
    ),
    keys: tx('investimento investire presentazione deck round soci', 'investment invest presentation deck round shareholders'),
    link: 'investors',
  },
];

/** Le FAQ dell'edizione che si sta compilando. */
export const FAQS = ALL_FAQS.filter((f) => (IS_FULL_EDITION ? !f.publicOnly : !f.fullOnly));
