// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { rename, rm } from 'node:fs/promises';
import { helpSitemapEntries } from './src/help/sitemap.mjs';
import { rehypeHelp } from './src/help/rehype-help.mjs';
import { canonicalSlug, pagePath } from './src/i18n/paths.mjs';
import { guideSitemapEntries } from './src/guides/config.mjs';

// Help-artikels hebben per taal een ander pad (/help, /fr/aide, /en/help), dus hun
// taalversies (hreflang) en laatste wijziging zetten we zelf in de sitemap.
const helpSitemap = helpSitemapEntries();
const guideSitemap = guideSitemapEntries();

/** Taalversies van een gewone pagina: het adres verschilt per taal (src/i18n/paths.mjs). */
function pageLinks(url) {
  const { origin, pathname } = new URL(url);
  const [, lang, rest] = pathname.match(/^\/(?:(fr|en)\/)?(.*?)\/?$/) ?? [];
  const slug = canonicalSlug(lang ?? 'nl', rest ?? '');
  return ['nl', 'fr', 'en'].map((l) => ({ lang: l, url: origin + pagePath(l, slug) }));
}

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
  integrations: [
    localized404,
    sitemap({
      // Niet-gelinkte pagina's (noindex) horen niet in de sitemap.
      filter: (page) => !/\/(startperiode|afspraak|rendez-vous|appointment|404)(\/|$)/.test(new URL(page).pathname),
      serialize(item) {
        const { pathname } = new URL(item.url);
        const eigen = helpSitemap.get(pathname) ?? guideSitemap.get(pathname);
        return { ...item, ...(eigen ?? { links: pageLinks(item.url) }) };
      },
    }),
  ],
  markdown: { rehypePlugins: [rehypeHelp] },
  vite: {
    plugins: [tailwindcss()]
  }
});
