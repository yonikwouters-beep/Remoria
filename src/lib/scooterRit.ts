/**
 * Gilbert rijdt op zijn scooter de poort uit (Over ons). Eén uitgeknipte foto op een fijn raster:
 * het raster groeit vanuit het einde van de weg (perspectief) en buigt een beetje. Zijn sjaal wappert;
 * zijn armen draaien elk als één stevig geheel rond de schouder, om het evenwicht te houden. Daarna gaat de wind liggen en stopt het tekenen helemaal.
 *
 * Alle maten in mm op het doek van 154 x 176, zoals de lagen in AlpenPoort.astro.
 */
const B = 154, H = 176, RAND = 0.08 * B; // het doek steekt links en rechts 8% uit
const EINDE = [77, 132] as const; // waar de weg verdwijnt
const FOTO = [7.3, 10, 138, 184.84] as const; // links, boven, breed, hoog
const WIEL = [77, 205] as const;
const RIT = 0.7, WIND = 8; // seconden

const VERT = `#version 300 es
in vec2 uv; uniform float s, lat, rol, t, sjaal; uniform vec2 arm; uniform vec2 dpr; out vec2 v;
const vec2 E = vec2(${EINDE.join('.,')}.), W = vec2(${WIEL.join('.,')}.);
vec2 mm(vec2 q){ return vec2(${FOTO[0]} + ${FOTO[2]}. * q.x, ${FOTO[1]}. + ${FOTO[3]} * q.y); }
vec2 draai(vec2 q, vec2 om, float hoek){ q -= om; float c = cos(hoek), n = sin(hoek); return om + vec2(c * q.x - n * q.y, n * q.x + c * q.y); }
void main(){
  v = uv; float dx = uv.x - .505, zij = sign(dx), ver = abs(dx);
  // Sjaal: enkel het stuk naast zijn hals. Voorbij .72 begint de lucht, en daarna zijn hand.
  float k = smoothstep(.578, .71, uv.x) * (1. - smoothstep(.73, .79, uv.x)) * smoothstep(.36, .39, uv.y) * (1. - smoothstep(.452, .474, uv.y));
  // Arm: van schouder tot vingertoppen, zonder de bagage eronder en de sjaal erboven.
  float a = smoothstep(.10, .20, ver) * (1. - smoothstep(.557, .612, uv.y)) * (1. - (1. - smoothstep(.462, .476, uv.y)) * (1. - smoothstep(.23, .28, ver)));
  vec2 p = draai(mm(uv), mm(vec2(.505 + zij * .115, .505)), a * (zij < 0. ? arm.x : arm.y));
  float f = t * 10.5 - (uv.x - .578) * 30.;
  p.y += sjaal * k * 2.7 * sin(f); p.x += sjaal * k * .9 * cos(f * .9);
  p = draai(p, W, rol);
  p.x += lat; p = E + (p - E) * s;
  gl_Position = vec4((p.x + ${RAND}) / ${B + 2 * RAND} * 2. - 1., 1. - p.y / ${H}. * 2., 0., 1.);
}`;
const FRAG = `#version 300 es
precision mediump float; in vec2 v; uniform sampler2D foto; uniform float zicht, ver; out vec4 o;
void main(){
  vec4 c = texture(foto, v);
  c.rgb = mix(c.rgb, vec3(.80, .87, .95) * c.a, ver * .3);              // lichte nevel in de verte
  o = c * zicht * (1. - min(1., ver * 6.) * smoothstep(.9, .985, v.y)); // onderweg lost het wiel op in de sneeuw
}`;
const VERT_S = `#version 300 es
in vec4 d; uniform float px; out float z;
void main(){ z = d.w; gl_Position = vec4((d.x + ${RAND}) / ${B + 2 * RAND} * 2. - 1., 1. - d.y / ${H}. * 2., 0., 1.); gl_PointSize = max(1.5, d.z * px); }`;
const FRAG_S = `#version 300 es
precision mediump float; in float z; out vec4 o;
void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = (exp(-3.2 * r * r) - .04) * z; if (a <= 0.) discard; o = vec4(.965, .98, 1., 1.) * a; }`;

type Vlok = { x: number; y: number; vx: number; vy: number; g: number; r: number; leeft: number; duur: number; dek: number };

export async function startRit(el: HTMLElement) {
  const img = el.querySelector<HTMLImageElement>('.alpen__opa')!;
  const doek = el.querySelector<HTMLCanvasElement>('.alpen__doek')!;
  const gewoon = () => el.classList.remove('is-rit', 'is-gl');
  try {
    await img.decode();
    const gl = doek.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true });
    if (!gl) return gewoon();

    const maak = (vs: string, fs: string) => {
      const p = gl.createProgram()!;
      for (const [soort, bron] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
        const sh = gl.createShader(soort)!;
        gl.shaderSource(sh, bron);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) || 'shader');
        gl.attachShader(p, sh);
      }
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
      return p;
    };
    const mens = maak(VERT, FRAG), sneeuw = maak(VERT_S, FRAG_S);
    const u = Object.fromEntries(['s', 'lat', 'rol', 't', 'arm', 'sjaal', 'zicht', 'ver'].map((n) => [n, gl.getUniformLocation(mens, n)]));
    const px = gl.getUniformLocation(sneeuw, 'px');

    // Raster over de foto
    const NX = 72, NY = 80;
    const punten = new Float32Array((NX + 1) * (NY + 1) * 2);
    const vlakken = new Uint16Array(NX * NY * 6);
    for (let y = 0, i = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) { punten[i++] = x / NX; punten[i++] = y / NY; }
    for (let y = 0, i = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
      const a = y * (NX + 1) + x;
      vlakken.set([a, a + 1, a + NX + 1, a + 1, a + NX + 2, a + NX + 1], i);
      i += 6;
    }
    const rasterVao = gl.createVertexArray();
    gl.bindVertexArray(rasterVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, punten, gl.STATIC_DRAW);
    const plek = gl.getAttribLocation(mens, 'uv');
    gl.enableVertexAttribArray(plek);
    gl.vertexAttribPointer(plek, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, vlakken, gl.STATIC_DRAW);

    const vlokVao = gl.createVertexArray();
    gl.bindVertexArray(vlokVao);
    const vlokBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vlokBuf);
    const MAX = 900, data = new Float32Array(MAX * 4);
    gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    const plekD = gl.getAttribLocation(sneeuw, 'd');
    gl.enableVertexAttribArray(plekD);
    gl.vertexAttribPointer(plekD, 4, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let vlokken: Vlok[] = [];
    const R = (a: number, b: number) => a + Math.random() * (b - a);
    const zacht = (a: number, b: number, x: number) => { const q = Math.min(1, Math.max(0, (x - a) / (b - a))); return q * q * (3 - 2 * q); };

    let tijd = 0, vorige = 0, raf = 0, zichtbaar = false, klaar = false, gebarsten = false;

    const teken = (dt: number) => {
      const w = Math.round(doek.clientWidth * Math.min(devicePixelRatio || 1, 2));
      const h = Math.round(doek.clientHeight * Math.min(devicePixelRatio || 1, 2));
      if (doek.width !== w || doek.height !== h) { doek.width = w; doek.height = h; }
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const q = Math.min(1, tijd / RIT), na = Math.max(0, tijd - RIT);
      const veer = na > 0 ? Math.exp(-3.6 * na) * Math.sin(9 * na) : 0;
      // Hij is meteen goed zichtbaar op de weg en schiet in één slinger de poort uit.
      const s = (1 / (1 + 4 * (1 - q) ** 1.8)) * (1 + 0.022 * veer);
      const los = (1 - q) ** 0.8;
      const lat = -13 * Math.sin(q * 4) * los;
      const rol = -0.06 * Math.cos(q * 4) * los + 0.012 * veer;
      // Armen: tegen de helling in, een veer bij het stoppen, en dan komt hij tot rust.
      const zoekt = 0.03 * (na === 0 ? 1 : Math.exp(-0.9 * na) * (1 - zacht(3, 5, na)));
      const armL = -0.6 * rol + zoekt * Math.sin(tijd * 4.2) + 0.05 * veer;
      const armR = -0.6 * rol + zoekt * Math.sin(tijd * 4.2 - 0.7) - 0.05 * veer;
      // Tijdens de rit volle wind; daarna gaat ze traag liggen tot hij stilstaat zoals op de foto.
      const wind = na === 0 ? 1 : (0.6 + 0.4 * Math.exp(-1.6 * na)) * (1 - zacht(WIND - 5, WIND, na));

      gl.useProgram(mens);
      gl.bindVertexArray(rasterVao);
      gl.uniform1f(u.s, s); gl.uniform1f(u.lat, lat); gl.uniform1f(u.rol, rol); gl.uniform1f(u.t, tijd);
      gl.uniform2f(u.arm, armL, armR); gl.uniform1f(u.sjaal, wind);
      gl.uniform1f(u.zicht, zacht(0, 0.12, q));
      gl.uniform1f(u.ver, Math.max(0, 1 - s));
      gl.drawElements(gl.TRIANGLES, vlakken.length, gl.UNSIGNED_SHORT, 0);

      // Opstuivende sneeuw bij het wiel, een wolk als hij door de poort komt, dan enkel nog wat vlokken
      const wx = EINDE[0] + (WIEL[0] + lat - EINDE[0]) * s, wy = EINDE[1] + (WIEL[1] - EINDE[1]) * s;
      if (dt > 0) {
        if (q < 1) {
          for (let i = 0; i < 9; i++) {
            const zij = Math.random() < 0.5 ? -1 : 1;
            vlokken.push({ x: wx + R(-20, 20) * s, y: wy - R(0, 5) * s, vx: zij * R(6, 80) * s, vy: -R(15, 95) * s, g: 150 * s, r: R(0.8, 3) * (0.3 + s), leeft: 0, duur: R(0.3, 0.8), dek: 1 });
          }
          // zachte stuifwolk rond het wiel
          for (let i = 0; i < 2; i++) vlokken.push({ x: wx + R(-24, 24) * s, y: wy + R(-3, 3) * s, vx: R(-26, 26) * s, vy: -R(4, 26) * s, g: 10 * s, r: R(16, 32) * s, leeft: 0, duur: R(0.3, 0.6), dek: 0.75 });
        }
        if (!gebarsten && s > 0.62) {
          gebarsten = true;
          for (let i = 0; i < 380; i++) {
            const zij = i % 2 ? 1 : -1;
            vlokken.push({ x: 77 + zij * R(4, 50), y: R(H * 0.82, H + 4), vx: zij * R(4, 82), vy: -R(30, 205), g: R(120, 210), r: R(0.5, 2.7) * (Math.random() < 0.12 ? 1.8 : 1), leeft: -R(0, 0.25), duur: R(0.6, 1.7), dek: 1 });
          }
          for (let i = 0; i < 26; i++) {
            const zij = i % 2 ? 1 : -1;
            vlokken.push({ x: 77 + zij * R(0, 46), y: R(H * 0.92, H + 8), vx: zij * R(8, 42), vy: -R(12, 58), g: 18, r: R(24, 54), leeft: -R(0, 0.2), duur: R(0.7, 1.5), dek: 0.42 });
          }
        }
        if (na > 0 && wind > 0.12 && Math.random() < 0.35 * wind) vlokken.push({ x: R(20, 150), y: R(4, 60), vx: R(-16, -4), vy: R(6, 16), g: 2, r: R(0.7, 1.9), leeft: 0, duur: R(3, 5), dek: 0.9 });
      }
      vlokken = vlokken.filter((v) => v.leeft < v.duur).slice(-MAX);
      let n = 0;
      for (const v of vlokken) {
        v.leeft += dt;
        if (v.leeft <= 0) continue;
        v.vy += v.g * dt; v.x += v.vx * dt; v.y += v.vy * dt; v.vx *= 1 - 0.9 * dt;
        const deel = v.leeft / v.duur;
        data.set([v.x, v.y, v.r, v.dek * Math.min(1, deel * 8) * (1 - deel)], n++ * 4);
      }
      if (n) {
        gl.useProgram(sneeuw);
        gl.bindVertexArray(vlokVao);
        gl.bindBuffer(gl.ARRAY_BUFFER, vlokBuf);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n * 4);
        gl.uniform1f(px, h / H);
        gl.drawArrays(gl.POINTS, 0, n);
      }
      if (q >= 0.93) el.classList.add('is-er');
      klaar = na > WIND && !vlokken.length;
    };

    const lus = (nu: number) => {
      raf = 0;
      const dt = vorige ? Math.min(0.05, (nu - vorige) / 1000) : 0;
      vorige = nu;
      tijd += dt;
      teken(dt);
      if (!klaar && zichtbaar) raf = requestAnimationFrame(lus);
    };
    const verder = () => { if (!raf && !klaar && zichtbaar) { vorige = 0; raf = requestAnimationFrame(lus); } };

    el.classList.add('is-gl');
    teken(0);
    // Vertrekken als de poort goed in beeld is (op gsm staat ze onder de tekst); pauzeren als ze weg is.
    new IntersectionObserver(([e]) => { zichtbaar = e.isIntersecting && (tijd > 0 || e.intersectionRatio >= 0.5); verder(); }, { threshold: [0, 0.5] }).observe(el);
    new ResizeObserver(() => { if (!raf) teken(0); }).observe(doek);
    doek.addEventListener('webglcontextlost', gewoon);

    // Klikken of tikken: nog eens. Met de muis erover: de wind steekt weer op.
    el.addEventListener('click', () => { tijd = 0; gebarsten = false; klaar = false; vlokken = []; el.classList.remove('is-er'); verder(); });
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && klaar) { tijd = RIT + 1.6; klaar = false; verder(); } });
  } catch {
    gewoon();
  }
}
