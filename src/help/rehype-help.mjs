/**
 * Kleine aanpassingen aan de help-artikels bij het bouwen van de site:
 *  - links via /help/go/<id>?lang=.. wijzen meteen naar het juiste artikel (geen omweg, en ze
 *    werken ook zonder de Cloudflare-functie, bv. in de lokale preview);
 *  - schermafbeeldingen uit public/help krijgen hun breedte en hoogte (geen verspringende tekst),
 *    worden pas geladen als ze in beeld komen en een telefoonscherm wordt smaller getoond;
 *  - twee schermafbeeldingen in dezelfde alinea staan naast elkaar.
 */
import fs from 'node:fs';
import path from 'node:path';
import { helpArticlePath } from './config.mjs';
import { ROOT, loadArticles } from './load.mjs';

/** Breedte en hoogte van een WebP-bestand (VP8, VP8L of VP8X). */
function webpSize(file) {
  const b = fs.readFileSync(file);
  const kind = b.toString('latin1', 12, 16);
  if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  if (kind === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
  }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

function walk(node, visit) {
  // Frans: vraagteken, dubbelpunt en sluitend aanhalingsteken nooit alleen op een nieuwe regel.
  if (node.type === 'text') node.value = node.value.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
  if (node.type === 'element') visit(node);
  for (const child of node.children ?? []) walk(child, visit);
}

export function rehypeHelp() {
  let paths;
  return (tree) => {
    // Bij de eerste pagina inlezen, zodat een nieuw artikel ook meteen gevonden wordt.
    paths ??= new Map(loadArticles().filter((a) => !a.draft).map((a) => [`${a.id}|${a.lang}`, helpArticlePath(a.lang, a.slug)]));
    walk(tree, (node) => {
      // Twee schermafbeeldingen in één alinea staan naast elkaar.
      if (node.tagName === 'p') {
        const kids = (node.children ?? []).filter((c) => c.type !== 'text' || c.value.trim());
        if (kids.length === 2 && kids.every((c) => c.tagName === 'img')) node.properties = { ...node.properties, className: ['help-pair'] };
      }
      if (node.tagName === 'a') {
        const go = /^\/help\/go\/([a-z0-9-]+)\?lang=([a-z]{2})$/.exec(String(node.properties?.href ?? ''));
        const target = go && paths.get(`${go[1]}|${go[2]}`);
        if (target) node.properties.href = target;
      }
      const src = String(node.properties?.src ?? '');
      if (node.tagName === 'img' && /^\/help\/[a-z0-9-]+\.webp$/.test(src)) {
        const [width, height] = webpSize(path.join(ROOT, 'public', src));
        Object.assign(node.properties, { width, height, loading: 'lazy', decoding: 'async' });
        if (height > width * 1.5) node.properties.className = ['help-phone'];
        else if (height > width || width < 800) node.properties.className = ['help-narrow'];
      }
    });
  };
}
