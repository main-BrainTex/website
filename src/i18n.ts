// Rotte bilingui: italiano alla radice, inglese sotto /en.
import { IS_FULL_EDITION, SITE } from './config';

export type Lang = 'it' | 'en';
export const LANGS: Lang[] = ['it', 'en'];

export const ROUTES = {
  home: { it: '/', en: '/en' },
  product: { it: '/prodotto', en: '/en/product' },
  trial: { it: '/prova', en: '/en/try' },
  simulator: { it: '/simulatore', en: '/en/simulator' },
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
export const FULL_ONLY_ROUTES: readonly RouteKey[] = ['trial', 'simulator'];

/** true se la pagina esiste nell'edizione che si sta compilando. */
export const isPublished = (key: RouteKey) => IS_FULL_EDITION || !FULL_ONLY_ROUTES.includes(key);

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
    nav: {
      product: 'Prodotto',
      trial: 'Prova BrainTex',
      simulator: 'Simulatore',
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
    },
  },
  en: {
    skip: 'Skip to content',
    menu: 'Menu',
    mainNav: 'Main navigation',
    navGroups: { solution: 'Solution', collab: 'Work with us', company: 'Company', resources: 'Resources' },
    langSwitch: 'Italiano',
    langSwitchLabel: 'Leggi in italiano',
    nav: {
      product: 'Product',
      trial: 'Try BrainTex',
      simulator: 'Simulator',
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
    },
  },
} as const;
