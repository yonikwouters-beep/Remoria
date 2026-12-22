/**
 * npm run legal:pdf
 *
 * Maakt de juridische PDF's in public/ opnieuw uit dezelfde teksten als de site
 * (src/i18n/legal). Zo lopen de PDF's nooit achter op de webpagina's:
 *   - Remoria-Verwerkersovereenkomst-Bijlage-AV.pdf  (de app linkt hiernaar)
 *   - Remoria-Algemene-Voorwaarden.pdf
 *   - Remoria-Privacyverklaring.pdf
 *
 * Nodig: Node 22.18 of nieuwer en Google Chrome (ander pad: CHROME_PATH=...).
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const legal = (file) => import(pathToFileURL(path.join(root, 'src/i18n/legal', file)).href);

const { privacyNl, termsNl } = await legal('nl.ts');
const { dpaNl } = await legal('dpa.ts');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function block(b) {
  if (b.type === 'p') return `<p${/^\d\. /.test(b.text) ? ' class="sub"' : ''}>${esc(b.text)}</p>`;
  if (b.type === 'ul') return `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
  return `<table>${b.items.map((i) => `<tr><th>${esc(i.term)}</th><td>${esc(i.text)}</td></tr>`).join('')}</table>`;
}

function html(doc) {
  return `<!doctype html><html lang="nl"><meta charset="utf-8"><title>${esc(doc.metaTitle)}</title><style>
    @page {
      size: A4; margin: 24mm 20mm 22mm;
      @top-right { content: "Remoria · ${doc.title}"; font: 8pt Helvetica, Arial, sans-serif; color: #1c2a43; }
      @bottom-center { content: "${doc.companyLine} · pagina " counter(page); font: 7.5pt Helvetica, Arial, sans-serif; color: #1c2a43; }
    }
    body { font: 10pt/1.55 Helvetica, Arial, sans-serif; color: #22262e; margin: 0; }
    h1 { font-size: 21pt; line-height: 1.2; color: #1c2a43; margin: 0 0 2mm; }
    .brand { font-size: 12pt; font-weight: 700; color: #b8934a; margin: 0 0 1mm; }
    .updated { font-style: italic; font-size: 9pt; margin: 0 0 6mm; }
    h2 { font-size: 12pt; color: #1c2a43; margin: 6mm 0 2mm; break-after: avoid; }
    h2.part { font-size: 14.5pt; margin-top: 9mm; border-bottom: 1px solid #d9c391; padding-bottom: 1.5mm; }
    p { margin: 0 0 2.6mm; orphans: 3; widows: 3; }
    p.sub { font-weight: 700; break-after: avoid; margin-top: 3mm; }
    ul { margin: 0 0 3mm; padding-left: 5mm; } li { margin-bottom: 1mm; } li::marker { color: #b8934a; }
    table { width: 100%; border-collapse: collapse; margin: 1mm 0 4mm; font-size: 9pt; line-height: 1.45; }
    tr { break-inside: avoid; }
    th, td { border: 1px solid #e3d3b1; padding: 2mm 2.5mm; text-align: left; vertical-align: top; } th { width: 34mm; }
  </style>
  <h1>${esc(doc.title)}</h1><p class="brand">${esc(doc.brand)}</p><p class="updated">${esc(doc.updated)}</p>
  ${doc.intro ? `<p>${esc(doc.intro)}</p>` : ''}
  ${doc.sections
    .map((s) => {
      const part = s.blocks.length === 0 || s.heading.startsWith('Bijlage');
      return `<h2${part ? ' class="part"' : ''}>${esc(s.heading)}</h2>${s.blocks.map(block).join('')}`;
    })
    .join('')}`;
}

const tmp = mkdtempSync(path.join(tmpdir(), 'remoria-legal-'));
try {
  for (const [doc, name] of [
    [dpaNl, 'Remoria-Verwerkersovereenkomst-Bijlage-AV'],
    [termsNl, 'Remoria-Algemene-Voorwaarden'],
    [privacyNl, 'Remoria-Privacyverklaring'],
  ]) {
    const src = path.join(tmp, `${name}.html`);
    writeFileSync(src, html(doc));
    execFileSync(
      chrome,
      ['--headless', '--disable-gpu', '--no-first-run', `--user-data-dir=${path.join(tmp, 'profiel')}`, '--no-pdf-header-footer', `--print-to-pdf=${path.join(root, 'public', `${name}.pdf`)}`, pathToFileURL(src).href],
      { stdio: 'ignore', timeout: 60_000 },
    );
    console.log(`public/${name}.pdf`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
