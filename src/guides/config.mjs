/**
 * Gidsen: praktische artikels voor families (/gidsen, /fr/guides). Eén .md per taal in
 * src/content/guides/<taal>/, met in elke taal dezelfde bestandsnaam. Het adres staat in `slug`.
 * Enkel in het Nederlands en het Frans.
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, parseMarkdown, toDateString } from '../help/load.mjs';
import { GUIDE_LANGS, GUIDE_BASE, guidePath } from './paths.mjs';

/** Taalversies en laatste wijziging voor de sitemap (astro.config.mjs). */
export function guideSitemapEntries() {
  const entries = new Map();
  const link = (lang, p) => ({ lang, url: `https://www.remoria.eu${p}` });
  const home = GUIDE_LANGS.map((lang) => link(lang, GUIDE_BASE[lang]));
  for (const lang of GUIDE_LANGS) entries.set(GUIDE_BASE[lang], { links: home });

  const dir = path.join(ROOT, 'src/content/guides');
  for (const file of fs.readdirSync(path.join(dir, 'nl')).filter((f) => f.endsWith('.md'))) {
    const versions = GUIDE_LANGS.map((lang) => ({
      lang,
      ...parseMarkdown(fs.readFileSync(path.join(dir, lang, file), 'utf8')).data,
    }));
    const links = versions.map((v) => link(v.lang, guidePath(v.lang, v.slug)));
    for (const v of versions) {
      entries.set(guidePath(v.lang, v.slug), { links, lastmod: new Date(toDateString(v.updated)).toISOString() });
    }
  }
  return entries;
}
