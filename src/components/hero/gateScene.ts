// Kopie van src/lib/gateScene.ts uit de app: dezelfde poort op de website. Enkel wat de hero nodig heeft.
/**
 * De poort van de startpagina, als zuivere meetkunde (geen React, geen browser).
 *
 * In het logo heeft de poort twee lijnen; de ruimte ertussen is hier de poort zelf, gebouwd uit
 * stenen. Elke gedeelde foto wordt een steen: de eerste is de sluitsteen bovenaan, daarna om de
 * beurt links en rechts naar beneden. Door de poort loopt een tegelpad vanaf de zon tot bij de
 * bezoeker. Pad, tegels, gras en de dikte van de poort staan in hetzelfde perspectief.
 *
 * Alles is in tekenpunten: hoogte ligt vast, breedte volgt het scherm (de poort staat in het midden).
 */

type Point = [number, number];

export interface Stone {
  /** Omtrek van de steen. */
  d: string;
  /** Kader rond de steen: zo groot wordt de foto uitgesneden. */
  x: number;
  y: number;
  w: number;
  h: number;
}

const P = (cx: number, cy: number, r: number, a: number): Point => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const F = (n: number) => n.toFixed(1);
const at = (p: Point) => `${F(p[0])} ${F(p[1])}`;

/** Steen in de boog, met zachte hoeken. */
function wedge(cx: number, cy: number, ri: number, ro: number, a0: number, a1: number, c: number): string {
  const di = c / ri;
  const dO = c / ro;
  return (
    `M${at(P(cx, cy, ri, a0 + di))}A${ri} ${ri} 0 0 1 ${at(P(cx, cy, ri, a1 - di))}` +
    `Q${at(P(cx, cy, ri, a1))} ${at(P(cx, cy, ri + c, a1))}L${at(P(cx, cy, ro - c, a1))}` +
    `Q${at(P(cx, cy, ro, a1))} ${at(P(cx, cy, ro, a1 - dO))}A${ro} ${ro} 0 0 0 ${at(P(cx, cy, ro, a0 + dO))}` +
    `Q${at(P(cx, cy, ro, a0))} ${at(P(cx, cy, ro - c, a0))}L${at(P(cx, cy, ri + c, a0))}` +
    `Q${at(P(cx, cy, ri, a0))} ${at(P(cx, cy, ri, a0 + di))}Z`
  );
}

/** Steen in een been van de poort. */
function block(x: number, y: number, w: number, h: number, c: number): string {
  return (
    `M${F(x + c)} ${F(y)}H${F(x + w - c)}Q${F(x + w)} ${F(y)} ${F(x + w)} ${F(y + c)}V${F(y + h - c)}` +
    `Q${F(x + w)} ${F(y + h)} ${F(x + w - c)} ${F(y + h)}H${F(x + c)}Q${F(x)} ${F(y + h)} ${F(x)} ${F(y + h - c)}` +
    `V${F(y + c)}Q${F(x)} ${F(y)} ${F(x + c)} ${F(y)}Z`
  );
}

const ARCH_STONES = 7;
/** Bochten van het pad: [afstand in meter, zijwaarts in meter]. De poort staat op 12,9 m. */
const BENDS_WIDE: Point[] = [[5, -2.7], [6.8, -1.65], [9.5, -0.45], [12.9, 0.42], [16.5, 0.92], [21, 0.8], [28, -0.1], [37, -1.05], [50, -1.05], [70, 0.3], [100, 1.4], [150, 1.5], [240, 0.8]];
const BENDS_NARROW: Point[] = [[5, -1.5], [6.8, -0.95], [9.5, -0.2], [12.9, 0.25], [16.5, 0.5], [21, 0.42], [28, -0.1], [37, -0.62], [50, -0.6], [70, 0.15], [100, 0.7], [150, 0.75], [240, 0.5]];
const EYE_HEIGHT = 1.6;
const GATE_DISTANCE = 12.9;
/** Achterkant van de poort: dezelfde boog, iets kleiner naar het verdwijnpunt toe. */
const DEPTH = 0.945;

export const GATE_SIZE = {
  wide: { height: 796, minWidth: 740, stones: 11 },
  narrow: { height: 616, minWidth: 390, stones: 15 },
} as const;
export type GateVariant = keyof typeof GATE_SIZE;

export function buildGate(variant: GateVariant, width: number) {
  const g = variant === "narrow";
  const W = Math.round(width);
  const H = GATE_SIZE[variant].height;
  const k = g ? 0.6 : 1;
  const cx = W / 2;
  const thick = g ? 57 : 136;
  const ri = g ? 120 : 214;
  const ro = ri + thick;
  const cy = (g ? 26 : 34) + ro;
  const foot = g ? 526 : 694;
  const gap = g ? 4 : 7;
  const corner = g ? 4 : 7;
  const rim = g ? 5 : 9;
  const hz = foot - (g ? 88 : 114);

  // ── Stenen ──
  const step = Math.PI / ARCH_STONES;
  const slack = gap / 2 / ((ri + ro) / 2);
  const arch: Stone[] = Array.from({ length: ARCH_STONES }, (_, i) => {
    const a0 = Math.PI + i * step + slack;
    const a1 = Math.PI + (i + 1) * step - slack;
    const edge: Point[] = [];
    for (const r of [ri, ro]) for (let n = 0; n <= 8; n++) edge.push(P(cx, cy, r, a0 + ((a1 - a0) * n) / 8));
    const xs = edge.map((p) => p[0]);
    const ys = edge.map((p) => p[1]);
    const x = Math.min(...xs);
    const y = Math.min(...ys);
    return { d: wedge(cx, cy, ri, ro, a0, a1, corner), x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
  });
  const legCount = g ? 4 : 2;
  const legHeight = (foot - cy) / legCount;
  const legs: Stone[] = [];
  for (let j = 0; j < legCount; j++) {
    const y = cy + j * legHeight + gap / 2;
    const h = legHeight - gap + (j === legCount - 1 ? gap / 2 : 0);
    for (const x of [cx - ro, cx + ri]) legs.push({ d: block(x, y, thick, h, corner), x, y, w: thick, h });
  }
  const stones = [arch[3], arch[2], arch[4], arch[1], arch[5], arch[0], arch[6], ...legs];

  // ── De opening en de dikte van de poort ──
  const sx = (x: number) => cx + (x - cx) * DEPTH;
  const sy = (y: number) => hz + (y - hz) * DEPTH;
  const rb = ri * DEPTH;
  const opening = `M${F(cx - ri)} ${foot}V${F(cy)}a${ri} ${ri} 0 0 1 ${2 * ri} 0V${foot}`;
  const backEdge = `M${F(cx - rb)} ${F(sy(foot))}V${F(sy(cy))}a${F(rb)} ${F(rb)} 0 0 1 ${F(2 * rb)} 0V${F(sy(foot))}`;
  const inside = `${opening}L${F(cx + rb)} ${F(sy(foot))}V${F(sy(cy))}a${F(rb)} ${F(rb)} 0 0 0 ${F(-2 * rb)} 0V${F(sy(foot))}Z`;
  const toBack = (x: number, y: number) => `M${F(x)} ${F(y)}L${F(sx(x))} ${F(sy(y))}`;
  let insideJoints = "";
  for (let i = 0; i <= ARCH_STONES; i++) insideJoints += toBack(...P(cx, cy, ri, Math.PI + i * step));
  for (let j = 1; j < legCount; j++) for (const d of [-ri, ri]) insideJoints += toBack(cx + d, cy + j * legHeight);

  // ── Het pad: punten in meter op de grond, daarna in perspectief ──
  const focal = ((foot - hz) * GATE_DISTANCE) / EYE_HEIGHT;
  const half = g ? 0.7 : 0.84;
  const project = (X: number, Z: number): Point => [cx + (focal * X) / Z, hz + (focal * EYE_HEIGHT) / Z];
  const bends = g ? BENDS_NARROW : BENDS_WIDE;
  const centre: Point[] = [];
  for (let i = 0; i < bends.length - 1; i++) {
    const q = [bends[Math.max(0, i - 1)], bends[i], bends[i + 1], bends[Math.min(bends.length - 1, i + 2)]];
    const [a, b, c, d] = q.map((p) => p[1]);
    const z0 = Math.log(q[1][0]);
    const z1 = Math.log(q[2][0]);
    for (let j = 0; j < 24; j++) {
      const s = j / 24;
      const X = 0.5 * (2 * b + (c - a) * s + (2 * a - 5 * b + 4 * c - d) * s * s + (3 * b - a - 3 * c + d) * s * s * s);
      centre.push([X, Math.exp(z0 + (z1 - z0) * s)]);
    }
  }
  let length = 0;
  const line = centre.map((c, i) => {
    const a = centre[Math.max(0, i - 1)];
    const b = centre[Math.min(centre.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const l = Math.hypot(dx, dz);
    if (i) length += Math.hypot(c[0] - a[0], c[1] - a[1]);
    return { c, n: [dz / l, -dx / l] as Point, length };
  });
  type Spot = { c: Point; n: Point };
  const off = (q: Spot, o: number) => project(q.c[0] + q.n[0] * o, q.c[1] + q.n[1] * o);
  const side = (o: number) => line.map((q) => at(off(q, o)));
  const pathEdges = `M${side(-half).join("L")}M${side(half).join("L")}`;
  const path = `M${side(-half).join("L")}L${side(half).reverse().join("L")}Z`;

  // Tegels: dwarsvoegen op vaste afstand, langsvoegen verspringend.
  const along = (L: number): Spot => {
    const i = line.findIndex((q) => q.length >= L);
    if (i < 1) return line[0];
    const a = line[i - 1];
    const b = line[i];
    const s = (L - a.length) / (b.length - a.length || 1);
    const mix = (p: Point, q: Point): Point => [p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s];
    return { c: mix(a.c, b.c), n: mix(a.n, b.n) };
  };
  let joints = "";
  let warmTiles = "";
  for (let L = 0, row = 0; L < 74; row++) {
    const now = along(L);
    const size = 0.62 + 0.16 * ((row * 7) % 3);
    const next = along(L + size);
    joints += `M${at(off(now, -half))}L${at(off(now, half))}`;
    const cuts = (row % 2 ? [-0.36, 0.3] : [-0.02]).map((o) => (o * half) / 0.84);
    for (const o of cuts) joints += `M${at(off(now, o))}L${at(off(next, o))}`;
    const edges = [-half, ...cuts, half];
    const w = (row * 5 + 1) % (edges.length - 1);
    if (row % 3 !== 1) {
      warmTiles += `M${at(off(now, edges[w]))}L${at(off(next, edges[w]))}L${at(off(next, edges[w + 1]))}L${at(off(now, edges[w + 1]))}Z`;
    }
    L += size;
  }

  // ── Gras en bloemen, altijd op dezelfde plek ──
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let tip: Point = [0, 0];
  const tuft = (x: number, y: number, h: number, blades: number) => {
    let d = "";
    for (let i = 0; i < blades; i++) {
      const o = (i - (blades - 1) / 2) * h * 0.2 + (rnd() - 0.5) * h * 0.1;
      const l = h * (0.55 + rnd() * 0.5);
      const b = o * 0.9 + (rnd() - 0.5) * h * 0.35;
      d += `M${F(x + o - h * 0.035)} ${F(y)}Q${F(x + o)} ${F(y - l * 0.6)} ${F(x + o + b)} ${F(y - l)}Q${F(x + o + h * 0.06)} ${F(y - l * 0.5)} ${F(x + o + h * 0.05)} ${F(y)}Z`;
      if (i === blades >> 1) tip = [x + o + b, y - l];
    }
    return d;
  };
  const far = { grass: "", flowers: [] as { x: number; y: number; r: number }[] };
  const near = { grass: "", flowers: [] as { x: number; y: number; r: number }[] };
  const plant = (X: number, Z: number, h: number) => {
    const [x, y] = project(X, Z);
    if (y > H + 6 || x < -20 || x > W + 20) return;
    const layer = Z > GATE_DISTANCE * 1.04 ? far : near;
    layer.grass += tuft(x, y, (focal * h) / Z, 4 + Math.floor(rnd() * 4));
    if (rnd() < 0.34 && Z < 34) layer.flowers.push({ x: tip[0], y: tip[1], r: Math.max(0.9, (focal * 0.018) / Z) });
  };
  for (let i = 0; i < line.length && line[i].c[1] <= 46; i += 2) {
    const q = line[i];
    for (const z of [-1, 1]) {
      if (rnd() < 0.5) plant(q.c[0] + q.n[0] * z * (half + 0.06 + rnd() * 0.14), q.c[1] + q.n[1] * z * 0.1, 0.09 + rnd() * 0.12);
    }
  }
  const field = Math.round((g ? 20 : 46) * Math.max(1, W / (g ? 390 : 1192)));
  for (let i = 0; i < field; i++) {
    const Z = 7 + Math.pow(rnd(), 1.4) * 24;
    const X = ((rnd() - 0.5) * W * 1.05 * Z) / focal;
    const size = 0.1 + rnd() * 0.1;
    const close = line.reduce((a, q) => (Math.abs(q.c[1] - Z) < Math.abs(a.c[1] - Z) ? q : a));
    const underGate = Z < GATE_DISTANCE * 1.12 && Z > GATE_DISTANCE * 0.96;
    if (Math.abs(X - close.c[0]) > half * 1.5 && !underGate) plant(X, Z, size);
  }
  let footGrass = "";
  const footTufts = g ? 9 : 19;
  for (const z of [-1, 1]) {
    for (let i = 0; i < footTufts; i++) {
      const x = cx + z * (ri - 3 * k + ((thick + 8 * k) * (i + rnd() * 0.7)) / footTufts);
      footGrass += tuft(x, foot + (2 + rnd() * 4) * k, (6 + rnd() * rnd() * 17) * (g ? 0.75 : 1), 4);
    }
  }

  // ── Heuvels, bosjes en populieren: één landschap, buiten en binnen de poort ──
  const wave = (y: number, amp: number, phase: number, freq: number) => {
    let d = `M0 ${H}`;
    for (let i = 0; i <= 48; i++) {
      const x = (W * i) / 48;
      const u = (x - cx) / (g ? 300 : 600);
      const rise = 0.55 * Math.sin(u * freq + phase) + 0.3 * Math.sin(u * freq * 2.3 + phase * 1.7) + 0.4 * Math.min(1, Math.abs(u));
      d += `L${F(x)} ${F(y - amp * k * rise)}`;
    }
    return `${d}L${W} ${H}Z`;
  };
  const poplar = (x: number, y: number, h: number) =>
    `M${F(x - h * 0.02)} ${F(y)}V${F(y - h * 0.16)}C${F(x - h * 0.17)} ${F(y - h * 0.3)} ${F(x - h * 0.12)} ${F(y - h * 0.78)} ${F(x)} ${F(y - h)}` +
    `C${F(x + h * 0.12)} ${F(y - h * 0.78)} ${F(x + h * 0.17)} ${F(y - h * 0.3)} ${F(x + h * 0.02)} ${F(y - h * 0.16)}V${F(y)}Z`;
  const bushes = (x: number, y: number, w: number, h: number) => {
    let d = `M${F(x - w / 2)} ${F(y)}`;
    const n = Math.max(3, Math.round(w / (h * 0.62)));
    const r = (w / n) * 0.62;
    for (let i = 1; i <= n; i++) {
      const s = i / n;
      const top = y - (i === n ? 0 : h * (0.35 + 0.5 * Math.sin(Math.PI * s) + 0.22 * Math.sin(i * 2.7 + x - cx)));
      d += `A${F(r)} ${F(r * 0.95)} 0 0 1 ${F(x - w / 2 + w * s)} ${F(top)}`;
    }
    return `${d}Z`;
  };
  const ty = hz + 7 * k;
  const nx = g ? 0.62 : 1;
  const nh = g ? 0.72 : 1;
  const treesInside =
    [[104, 34], [119, 40], [133, 36], [148, 43], [163, 37]].map(([x, h]) => poplar(cx + x * nx, ty, h * nh)).join("") +
    bushes(cx - 150 * nx, ty, 96 * nx, 19 * nh);
  const by = hz + 7 * k + 3;
  const treesOutside =
    [[-890, 170, 22], [-720, 110, 16], [-540, 150, 24], [-440, 84, 15], [455, 104, 17], [560, 130, 26], [745, 160, 18], [905, 120, 24], [-1090, 190, 20], [-1300, 130, 26], [-1520, 170, 18], [1090, 150, 20], [1310, 180, 25]]
      .filter(([x, w]) => Math.abs(x) - w / 2 < cx)
      .map(([x, w, h]) => bushes(cx + x, by, w, h))
      .join("") +
    [[-404, 38], [-391, 46], [-377, 41], [384, 36], [398, 44]].map(([x, h]) => poplar(cx + x, by, h)).join("");
  const cloud = (x: number, y: number, w: number, h: number) =>
    `M${F(cx + (x - w / 2) * k)} ${F(hz + y * k)}q${F(w * k * 0.25)} ${F(-h * k)} ${F(w * k * 0.5)} ${F(-h * k * 0.8)}` +
    `t${F(w * k * 0.5)} ${F(h * k * 0.8)}q${F(-w * k * 0.5)} ${F(h * k * 0.5)} ${F(-w * k)} 0Z`;

  return {
    W, H, k, cx, cy, ri, ro, foot, hz, narrow: g,
    stones, opening, backEdge, inside, insideJoints,
    /** Fijne gouden lijn rond de poort. */
    outerLine: `M${F(cx - ro - rim)} ${foot}V${F(cy)}a${ro + rim} ${ro + rim} 0 0 1 ${2 * (ro + rim)} 0V${foot}`,
    path, pathEdges, joints, warmTiles, far, near, footGrass,
    hillFar: wave(hz - 12 * k, 22, 0.6, 2.6),
    hillNear: wave(hz - 3 * k, 11, 2.4, 3.4),
    ground: wave(hz + 5 * k, 3, 1.1, 4.2),
    swell: wave(hz + (g ? 22 : 30), 7, 4.1, 3.1),
    treesInside,
    treesOutside: g ? "" : treesOutside,
    clouds: cloud(-118, -30, 120, 6) + cloud(-70, -21, 90, 4) + cloud(112, -52, 110, 5),
    /** Het licht dat 's avonds door de poort naar buiten valt. */
    spill: `M${F(cx - ri)} ${foot - 60}V${foot}L${F(cx - ri * 1.75)} ${H + 30}H${F(cx + ri * 1.75)}L${F(cx + ri)} ${foot}V${foot - 60}Z`,
  };
}
export type GateScene = ReturnType<typeof buildGate>;
