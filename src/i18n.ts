// Rotte bilingui: italiano alla radice, inglese sotto /en.
import { IS_FULL_EDITION, PUBLIC_SITE_URL, SITE } from './config';

export type Lang = 'it' | 'en';
export const LANGS: Lang[] = ['it', 'en'];

export const ROUTES = {
  home: { it: '/', en: '/en' },
  product: { it: '/prodotto', en: '/en/product' },
  simulator: { it: '/simulatore', en: '/en/simulator' },
  configurator: { it: '/configuratore', en: '/en/configurator' },
  calculator: { it: '/calcolatore', en: '/en/calculator' },
  next: { it: '/prossimo-passo', en: '/en/next-step' },
  benefits: { it: '/benefici', en: '/en/benefits' },
  about: { it: '/chi-siamo', en: '/en/about' },
  careers: { it: '/lavora-con-noi', en: '/en/careers' },
  partners: { it: '/partner', en: '/en/partners' },
  investors: { it: '/investitori', en: '/en/investors' },
  press: { it: '/parlano-di-noi', en: '/en/press' },
  contact: { it: '/contatti', en: '/en/contact' },
  faq: { it: '/domande-frequenti', en: '/en/faq' },
  glossary: { it: '/glossario-tessile', en: '/en/textile-glossary' },
  sustainability: { it: '/sostenibilita', en: '/en/sustainability' },
  privacy: { it: '/privacypolicy-braintex', en: '/en/privacy-policy' },
  cookies: { it: '/cookie-policy', en: '/en/cookie-policy' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof ROUTES;

/** Pagine solo nella versione completa (area riservata): nella versione pubblica non vengono generate. */
export const FULL_ONLY_ROUTES: readonly RouteKey[] = ['simulator', 'configurator', 'calculator', 'next'];

/**
 * Pagine solo nella versione pubblica (decisione 01/12/2026): nella completa, chi valuta BrainTex non ne ha bisogno.
 * I collegamenti a queste pagine dalla completa portano al sito pubblico.
 */
export const PUBLIC_ONLY_ROUTES: readonly RouteKey[] = ['about', 'careers', 'partners', 'press', 'investors', 'benefits', 'sustainability', 'contact'];

/** true se la pagina esiste nell'edizione che si sta compilando. */
export const isPublished = (key: RouteKey) =>
  IS_FULL_EDITION ? !PUBLIC_ONLY_ROUTES.includes(key) : !FULL_ONLY_ROUTES.includes(key);

/** Pagine generate nell'edizione corrente (menu, footer, sitemap). */
export const PUBLISHED_ROUTES = (Object.keys(ROUTES) as RouteKey[]).filter(isPublished);

/** Antepone il percorso base (es. /website in anteprima). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (path === '/') return base ? `${base}/` : '/';
  return `${base}${path}`;
}

/** Link interno a una pagina nella lingua data. */
export function href(key: RouteKey, lang: Lang): string {
  // Nella completa il contatto è "Il prossimo passo" (decisione 04/12/2026): lì arrivano anche ?chi=, ?tema= e ?domanda=.
  if (IS_FULL_EDITION && key === 'contact') return withBase(ROUTES.next[lang]);
  // Nella completa, le pagine solo pubbliche si aprono sul sito pubblico.
  if (IS_FULL_EDITION && PUBLIC_ONLY_ROUTES.includes(key)) return `${PUBLIC_SITE_URL}${ROUTES[key][lang].slice(1)}`;
  return withBase(ROUTES[key][lang]);
}

/** URL canonico assoluto, sempre su www.braintex.it. */
export function canonical(key: RouteKey, lang: Lang): string {
  return `${SITE.origin}${ROUTES[key][lang]}`;
}

export const UI = {
  it: {
    skip: 'Vai al contenuto',
    menu: 'Menu',
    mainNav: 'Navigazione principale',
    navGroups: { solution: 'Soluzione', collab: 'Collabora', company: 'Azienda', resources: 'Risorse' },
    langSwitch: 'English',
    langSwitchLabel: 'Read in English',
    demoPre: 'Richiedi una ',
    demoMain: 'demo',
    nav: {
      product: 'Prodotto',
      simulator: 'Simulatore',
      configurator: 'Configuratore',
      calculator: 'Calcolatore',
      next: 'Il prossimo passo',
      benefits: 'Benefici',
      about: 'Chi siamo',
      careers: 'Lavora con noi',
      partners: 'Partner',
      investors: 'Investitori',
      press: 'Parlano di noi',
      contact: 'Contatti',
      faq: 'Domande frequenti',
      glossary: 'Glossario tessile',
      sustainability: 'Sostenibilità',
    },
    footer: {
      fse: 'Realizzato con il finanziamento del Fondo Sociale Europeo Plus',
      ngeu: "Finanziato dall'Unione europea – NextGenerationEU",
      funderLogos: 'Loghi dei finanziatori',
      fseLogos: 'Coesione Italia 21-27 Piemonte, Cofinanziato dall’Unione europea, Repubblica Italiana, Regione Piemonte',
      legalSeat: 'Sede legale',
      operationalSeat: 'Sede operativa',
      taxVat: 'C.F. e P.IVA',
      registry: 'Registro Imprese di',
      capital: 'Capitale sociale',
      paidUp: 'i.v.',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
      cookiePrefs: 'Preferenze cookie',
      follow: 'Seguici su LinkedIn',
      reserved: 'Area riservata',
      publicSite: 'Sito pubblico',
      guide: 'Giro guidato',
    },
  },
  en: {
    skip: 'Skip to content',
    menu: 'Menu',
    mainNav: 'Main navigation',
    navGroups: { solution: 'Solution', collab: 'Work with us', company: 'Company', resources: 'Resources' },
    langSwitch: 'Italiano',
    langSwitchLabel: 'Leggi in italiano',
    demoPre: 'Request a ',
    demoMain: 'demo',
    nav: {
      product: 'Product',
      simulator: 'Simulator',
      configurator: 'Configurator',
      calculator: 'Calculator',
      next: 'Your next step',
      benefits: 'Benefits',
      about: 'About us',
      careers: 'Careers',
      partners: 'Partners',
      investors: 'Investors',
      press: 'Press',
      contact: 'Contact',
      faq: 'FAQ',
      glossary: 'Textile glossary',
      sustainability: 'Sustainability',
    },
    footer: {
      fse: 'Realizzato con il finanziamento del Fondo Sociale Europeo Plus',
      ngeu: "Finanziato dall'Unione europea – NextGenerationEU",
      funderLogos: 'Funders’ logos',
      fseLogos: 'Coesione Italia 21-27 Piemonte, Co-funded by the European Union, Italian Republic, Piedmont Region',
      legalSeat: 'Registered office',
      operationalSeat: 'Operational site',
      taxVat: 'Tax code and VAT no.',
      registry: 'Companies Register of',
      capital: 'Share capital',
      paidUp: 'fully paid',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
      cookiePrefs: 'Cookie preferences',
      follow: 'Follow us on LinkedIn',
      reserved: 'Reserved area',
      publicSite: 'Public website',
      guide: 'Guided tour',
    },
  },
} as const;
