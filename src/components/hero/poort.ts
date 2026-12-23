/** Tekent de avondpoort van de gedenkplek (StoneGate in de app) als één SVG, bij het bouwen van de site. */
import type { GateScene } from './gateScene';

const STAR = 'M0 -14 C1.2 -4 4 -1.2 14 0 C4 1.2 1.2 4 0 14 C-1.2 4 -4 1.2 -14 0 C-4 -1.2 -1.2 -4 0 -14Z';
/** [afstand tot het midden van de poort, hoogte, grootte] */
const STERREN: [number, number, number][] = [
  [-470, 70, 0.5], [-430, 214, 0.3], [-560, 150, 0.34], [-700, 48, 0.36], [-640, 300, 0.24], [-840, 180, 0.26], [-960, 60, 0.44], [-1110, 250, 0.26], [-1240, 110, 0.34], [-1420, 40, 0.3],
  [440, 60, 0.42], [500, 190, 0.3], [600, 96, 0.36], [470, 320, 0.24], [660, 262, 0.28], [760, 40, 0.4], [860, 180, 0.3], [1040, 90, 0.4], [1240, 220, 0.28],
];
const LICHT: [number, number, number, number][] = [[-6, 86, 1.15, 1], [30, 56, 0.55, 0.85], [40, 106, 0.44, 0.8], [-46, 66, 0.36, 0.65]];
const stops = (list: [string, string, number?][]) => list.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('');

export function tekenPoort(s: GateScene, foto: (i: number) => string, aan: number): string {
  const { W, H, k, cx, cy, ri, ro, foot, hz } = s;
  const lin = (id: string, y1: number, y2: number, list: [string, string, number?][]) =>
    `<linearGradient id="hp-${id}" x1="0" y1="${y1}" x2="0" y2="${y2}" gradientUnits="userSpaceOnUse">${stops(list)}</linearGradient>`;
  const bloemen = (l: { x: number; y: number; r: number }[]) =>
    `<g fill="#FFF0CE" opacity=".95">${l.map((f) => `<circle cx="${f.x.toFixed(1)}" cy="${f.y.toFixed(1)}" r="${f.r.toFixed(1)}"/>`).join('')}</g>`;
  const ster = (x: number, y: number, z: number, extra: string) => `<path d="${STAR}" transform="translate(${(cx + x).toFixed(1)} ${y}) scale(${z})" ${extra}/>`;

  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" focusable="false">
<defs>
${lin('lucht', 0, H, [['0', '#141D33'], ['.42', '#2A3550'], ['.64', '#6B6270'], ['.77', '#C99A68'], ['.8', '#DDB27A']])}
<radialGradient id="hp-gloed">${stops([['0', '#FFD893', 0.75], ['1', '#FFD893', 0]])}</radialGradient>
${lin('binnen', cy - ri, foot, [['0', '#FFF4DC'], ['.55', '#FFEFCF'], ['.84', '#FCE3B0'], ['1', '#F6D597']])}
<radialGradient id="hp-steen" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy + (foot - cy) * 0.35}" r="${ro * 1.28}">${stops([['.5', '#F0CB8D'], ['.74', '#A58C78'], ['1', '#66616D']])}</radialGradient>
<filter id="hp-zacht" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
${lin('grond', hz, H, [['0', '#5E5560'], ['.45', '#343549'], ['1', '#161D30']])}
${lin('schijn', hz, H, [['0', '#F3CF8C'], [((foot - hz) / (H - hz)).toFixed(2), '#CDA263'], ['1', '#CDA263', 0]])}
${lin('glooi', hz + 18 * k, foot - 8, [['0', '#FFF0C8', 0.34], ['1', '#FFF0C8', 0]])}
${lin('dikte', cy - ri, foot, [['0', '#C99E62'], ['.6', '#E9C181'], ['1', '#F7D79C']])}
${lin('pad', hz, H, [['0', '#FFF6DD'], ['.5', '#FBE6BC'], ['1', '#A98866']])}
${lin('voeg', hz + 18 * k, foot, [['0', '#94692F', 0], ['.55', '#94692F', 0.34], ['1', '#94692F', 0.46]])}
<clipPath id="hp-open"><path d="${s.opening}Z"/></clipPath>
<clipPath id="hp-onder"><rect y="${foot - 1}" width="${W}" height="${H - foot + 1}"/></clipPath>
<clipPath id="hp-oppad"><path d="${s.path}"/></clipPath>
${s.stones.map((q, i) => `<clipPath id="hp-c${i}"><path d="${q.d}"/></clipPath>`).join('')}
</defs>
<rect width="${W}" height="${H}" fill="url(#hp-lucht)"/>
<g fill="#F6E3B8">${STERREN.map(([x, y, z], i) => ster(x, y, z, `class="hp-ster" style="--i:${i}"`)).join('')}</g>
<ellipse cx="${cx}" cy="${hz}" rx="${ro * 1.7}" ry="${ro * 1.05}" fill="url(#hp-gloed)"/>
<path d="${s.hillFar}" fill="#8A7270" opacity=".6"/><path d="${s.treesOutside}" fill="#4A4354" opacity=".9"/>
<path d="${s.hillNear}" fill="#5F5462"/><path d="${s.ground}" fill="url(#hp-grond)"/>
<ellipse cx="${cx}" cy="${foot + 3}" rx="${ro + 14}" ry="9" fill="#0B1020" opacity=".5" filter="url(#hp-zacht)"/>
<g clip-path="url(#hp-onder)"><path d="${s.spill}" fill="url(#hp-schijn)" filter="url(#hp-zacht)"/></g>
<g clip-path="url(#hp-open)">
<rect x="${cx - ri}" width="${2 * ri}" height="${hz + 20}" fill="url(#hp-binnen)"/>
<ellipse cx="${cx}" cy="${hz}" rx="${ri * 1.05}" ry="120" fill="#FFDC96" opacity=".7" filter="url(#hp-zacht)"/>
<path d="${s.clouds}" fill="#FFF6E0" opacity=".75"/>
<circle cx="${cx + 3}" cy="${hz - 13}" r="46" fill="#FFF3D2" filter="url(#hp-zacht)"/><circle cx="${cx + 3}" cy="${hz - 13}" r="17" fill="#FFFEFA"/>
<path d="${s.hillFar}" fill="#F2D195" opacity=".75"/><path d="${s.treesInside}" fill="#C79D58" opacity=".62"/>
<path d="${s.hillNear}" fill="#EFCB8A"/><path d="${s.ground}" fill="url(#hp-schijn)"/><path d="${s.swell}" fill="url(#hp-glooi)"/>
</g>
<path d="${s.path}" fill="url(#hp-pad)"/>
<g clip-path="url(#hp-oppad)"><path d="${s.warmTiles}" fill="#D9A85E" opacity=".2"/><path d="${s.joints}" fill="none" stroke="url(#hp-voeg)" stroke-width="1.1"/></g>
<path d="${s.pathEdges}" fill="none" stroke="#8A6232" stroke-opacity=".5" stroke-width="1.3"/>
<g clip-path="url(#hp-open)"><ellipse cx="${cx + 3}" cy="${hz + 7}" rx="92" ry="13" fill="#FFF4D6" opacity=".8" filter="url(#hp-zacht)"/></g>
<path d="${s.far.grass}" fill="#93702F" opacity=".75"/>${bloemen(s.far.flowers)}
<path d="${s.inside}" fill="url(#hp-dikte)"/><path d="${s.insideJoints}" stroke="#7D5A2C" stroke-opacity=".6" stroke-width="1.2"/>
<path d="${s.backEdge}" fill="none" stroke="#FFF1CF" stroke-width="1.5"/>
<g fill="#C6A268" class="hp-licht">${LICHT.map(([x, y, z, o]) => ster(x, cy - ri + y, z, `opacity="${o}"`)).join('')}</g>
${s.stones.map((q, i) => `<g class="hp-steen${i === aan ? ' is-aan' : ''}" data-steen="${i}" style="--i:${i}"><path d="${q.d}" fill="url(#hp-steen)"/><g class="hp-foto" clip-path="url(#hp-c${i})"><image href="${foto(i)}" x="${q.x.toFixed(1)}" y="${q.y.toFixed(1)}" width="${q.w.toFixed(1)}" height="${q.h.toFixed(1)}" preserveAspectRatio="xMidYMid slice"/><path class="hp-dim" d="${q.d}" fill="#141D33"/></g><path class="hp-rand" d="${q.d}" fill="none" stroke="#F3D79E"/></g>`).join('')}
<path d="${s.opening}" fill="none" stroke="#F6DCA6" stroke-width="1.4"/>
<path d="${s.outerLine}" fill="none" stroke="#F0D193" stroke-opacity=".75" stroke-width="1.4"/>
<path d="${s.footGrass}" fill="#2C2C3C"/><path d="${s.near.grass}" fill="#6F5836" opacity=".85"/>${bloemen(s.near.flowers)}
</svg>`;
}
