// @ts-check
import { defineConfig } from 'astro/config';
import { FULL_ONLY_ROUTES, LANGS, PUBLIC_ONLY_ROUTES, ROUTES } from './src/i18n.ts';

// BASE_PATH: '/website/' per l'anteprima su GitHub Pages, '/' alla radice di www.braintex.it.
const base = process.env.BASE_PATH || '/';

// Pagine che esistono in una sola edizione, generate solo lì così il loro contenuto non finisce nell'altra:
// src/full-pages solo nella versione completa (senza EDITION), src/public-pages solo nella pubblica (EDITION=public).
/** @type {import('astro').AstroIntegration} */
const editionPages = {
  name: 'braintex-edition-pages',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      const isPublic = process.env.EDITION === 'public';
      const [keys, dir] = isPublic ? [PUBLIC_ONLY_ROUTES, 'public-pages'] : [FULL_ONLY_ROUTES, 'full-pages'];
      for (const key of keys) {
        for (const lang of LANGS) {
          injectRoute({ pattern: ROUTES[key][lang], entrypoint: `./src/${dir}/${key}-${lang}.astro` });
        }
      }
    },
  },
};

export default defineConfig({
  site: 'https://www.braintex.it',
  base,
  integrations: [editionPages],
  // URL senza slash finale e file .html (es. /privacypolicy-braintex), come sul sito attuale.
  trailingSlash: 'never',
  build: {
    format: 'file',
    inlineStylesheets: 'never',
  },
  compressHTML: true,
  // three.js (vista 3D della fabbrica) è un pezzo unico da ~550 kB, caricato solo su richiesta.
  vite: {
    build: { chunkSizeWarningLimit: 600 },
    // Costante per gli script nel browser: nella versione pubblica il codice riservato viene eliminato in build.
    define: { __FULL_EDITION__: JSON.stringify(process.env.EDITION !== 'public') },
  },
  markdown: { syntaxHighlight: false },
  // CSP generata da Astro (meta tag con hash degli script/stili inline).
  // Niente attributi style="" nel markup: la policy non li consente.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
        "connect-src 'self' https://api.simplyforms.app https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
        "font-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: {
        resources: ["'self'", 'https://www.googletagmanager.com'],
      },
    },
  },
});
