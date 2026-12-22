// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { rename, rm } from 'node:fs/promises';
import { helpSitemapEntries } from './src/help/sitemap.mjs';

// Help-artikels hebben per taal een ander pad (/help, /fr/aide, /en/help), dus hun
// taalversies (hreflang) en laatste wijziging zetten we zelf in de sitemap.
const helpSitemap = helpSitemapEntries();

// Cloudflare Pages zoekt bij een onbekend adres de dichtstbijzijnde 404.html. Astro maakt die
// enkel voor de hoofdtaal; voor /fr en /en verplaatsen we 404/index.html naar 404.html.
const localized404 = {
  name: 'localized-404',
  hooks: {
    /** @param {{ dir: URL }} options */
    'astro:build:done': async ({ dir }) => {
      for (const lang of ['fr', 'en']) {
        await rename(new URL(`${lang}/404/index.html`, dir), new URL(`${lang}/404.html`, dir));
        await rm(new URL(`${lang}/404/`, dir), { recursive: true });
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://www.remoria.eu',
  i18n: {
    defaultLocale: 'nl',
    locales: ['nl', 'en', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  // Oud adres van de startperiode-pagina (stond al in mails en op de flyer).
  redirects: {
    '/pilootpartners': '/startperiode/',
    '/fr/pilootpartners': '/fr/startperiode/',
    '/en/pilootpartners': '/en/startperiode/',
  },
  integrations: [
    localized404,
    sitemap({
      // Niet-gelinkte pagina's (noindex) horen niet in de sitemap.
      filter: (page) => !/\/(startperiode|pilootpartners|404)(\/|$)/.test(new URL(page).pathname),
      i18n: {
        defaultLocale: 'nl',
        locales: { nl: 'nl', en: 'en', fr: 'fr' },
      },
      serialize(item) {
        const help = helpSitemap.get(new URL(item.url).pathname);
        return help ? { ...item, ...help } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
