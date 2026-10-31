/* ============================================================
   views/ornamentos.js — el emblema, las viñetas y los iconos

   Todo es SVG puro (cadenas), en `currentColor`: el color lo pone el CSS
   (el verde, normalmente) y sirve igual en las dos versiones.

   El EMBLEMA es un ex libris: las tres bolas unitarias de R² superpuestas
   —el cuadrado de ℓ^∞, el círculo de ℓ², el rombo de ℓ¹— y una recta que
   sostiene al círculo. ℓ¹ y ℓ^∞ son duales entre sí y ℓ² es su propio
   dual: la dualidad entera en un dibujo de bolsillo.

   Los iconos de la interfaz (☾ ☼ ★ ✓ ▸) se dibujan aquí porque Space
   Grotesk no los trae: con un glifo de otra fuente desentonarían.
   ============================================================ */

const f = x => String(Math.round(x * 100) / 100);

/** Puntos de la esfera unitaria de ℓ^p en R² (superelipse), centro (cx,cy) y radio R. */
function esferaP(p, cx, cy, R, N = 96) {
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * 2 * Math.PI;
    const c = Math.cos(t), s = Math.sin(t);
    const x = Math.sign(c) * Math.pow(Math.abs(c), 2 / p);
    const y = Math.sign(s) * Math.pow(Math.abs(s), 2 / p);
    pts.push([cx + R * x, cy - R * y]);
  }
  return 'M' + pts.map(([x, y]) => f(x) + ' ' + f(y)).join('L') + 'Z';
}

/* ------------------------------------------------------------ emblema */

function emblemaNucleo(cx, cy, R, trazo) {
  const a = Math.PI / 4;
  const tx = cx + R * Math.cos(a), ty = cy - R * Math.sin(a);
  const L = R * 0.95;
  return `<g class="emb-formas" fill="none" stroke="currentColor" stroke-width="${trazo}" stroke-linejoin="round">
      <rect class="traza" pathLength="1" x="${f(cx - R)}" y="${f(cy - R)}" width="${f(2 * R)}" height="${f(2 * R)}"/>
      <circle class="traza" pathLength="1" cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}"/>
      <path class="traza" pathLength="1" d="M${f(cx)} ${f(cy - R)}L${f(cx + R)} ${f(cy)}L${f(cx)} ${f(cy + R)}L${f(cx - R)} ${f(cy)}Z"/>
      <line class="traza emb-recta" pathLength="1" x1="${f(tx - L)}" y1="${f(ty - L)}" x2="${f(tx + L)}" y2="${f(ty + L)}"/>
    </g>
    <circle class="emb-punto" cx="${f(cx)}" cy="${f(cy)}" r="${f(trazo * 1.3)}" fill="currentColor"/>
    <circle class="emb-punto" cx="${f(tx)}" cy="${f(ty)}" r="${f(trazo * 1.6)}" fill="currentColor"/>`;
}

/**
 * El emblema. `anillo` le pone el aro con la leyenda (portada); sin él es
 * la versión chica (cabecera, favicon, colofón).
 */
export function emblema(clase = '', anillo = false, leyenda = 'ANÁLISIS FUNCIONAL · DUALIDAD · INTERROGACIÓN III · MMXXVI · ') {
  if (!anillo) {
    return `<svg class="${clase}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${emblemaNucleo(50, 50, 30, 2.2)}</svg>`;
  }
  return `<svg class="${clase}" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
    <defs><path id="emb-aro" d="M120 120 m-95 0 a95 95 0 1 1 190 0 a95 95 0 1 1 -190 0"/></defs>
    <g fill="none" stroke="currentColor">
      <circle class="traza" pathLength="1" cx="120" cy="120" r="112" stroke-width="1.1"/>
      <circle class="traza" pathLength="1" cx="120" cy="120" r="108" stroke-width=".5"/>
      <circle class="traza" pathLength="1" cx="120" cy="120" r="82" stroke-width=".5"/>
    </g>
    <text class="emb-leyenda" fill="currentColor"><textPath href="#emb-aro" startOffset="0" textLength="590" lengthAdjust="spacing">${leyenda}</textPath></text>
    ${emblemaNucleo(120, 120, 46, 1.4)}
  </svg>`;
}

/** El favicon: el emblema chico, en verde sobre el negro del póster, como data URI. */
export function faviconURI() {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%230B0F0D'/><g fill='none' stroke='%234CD69B' stroke-width='5'><rect x='22' y='22' width='56' height='56'/><circle cx='50' cy='50' r='28'/><path d='M50 22L78 50L50 78L22 50Z'/></g></svg>`;
  return 'data:image/svg+xml,' + svg.replace(/</g, '%3C').replace(/>/g, '%3E');
}

/* ------------------------------------------------------------ viñetas de capítulo */

const VINETAS = {
  /* I · El dual y el bidual: J lleva la bola de X dentro de la de X**. */
  dual: () => `
    <circle class="traza" pathLength="1" cx="42" cy="60" r="20"/>
    <circle class="traza vin-tenue" pathLength="1" cx="128" cy="60" r="38" stroke-dasharray="2 3"/>
    <circle class="traza" pathLength="1" cx="128" cy="60" r="20"/>
    <path class="traza" pathLength="1" d="M64 52 C82 36 96 36 106 46"/>
    <path d="M101 41 L107 47 L99 49" class="traza" pathLength="1"/>
    <text class="vin-t" x="78" y="34">J</text>
    <text class="vin-t vin-chica" x="34" y="98">B</text>
    <text class="vin-t vin-chica" x="150" y="104">B**</text>`,
  /* II · Hahn–Banach: un convexo, un punto fuera y la recta que los separa. */
  separacion: () => `
    <path class="traza" pathLength="1" d="M30 78 C26 52 44 30 70 32 C92 34 100 56 92 76 C84 94 40 98 30 78 Z"/>
    <line class="traza vin-recta" pathLength="1" x1="104" y1="10" x2="128" y2="112"/>
    <circle class="vin-p" cx="140" cy="46" r="3"/>
    <text class="vin-t vin-chica" x="146" y="40">x₀</text>
    <text class="vin-t vin-chica" x="54" y="66">C</text>`,
  /* III · Topologías débiles: sin(nt) cada vez más rápido, y su promedio se apaga. */
  ondas: () => {
    let s = '';
    [3, 6, 12].forEach((k, i) => {
      const pts = [];
      for (let j = 0; j <= 160; j++) {
        const x = 12 + j;
        const y = 60 + (20 - i * 5) * Math.sin(k * Math.PI * j / 160);
        pts.push(f(x) + ' ' + f(y));
      }
      s += `<path class="traza${i ? ' vin-tenue' : ''}" pathLength="1" d="M${pts.join('L')}"/>`;
    });
    return s + '<line class="traza vin-eje" pathLength="1" x1="10" y1="60" x2="176" y2="60"/>';
  },
  /* IV · Reflexivos: la bola y su reflejo, idénticos a través del espejo. */
  espejo: () => `
    <circle class="traza" pathLength="1" cx="52" cy="60" r="28"/>
    <circle class="traza vin-tenue" pathLength="1" cx="136" cy="60" r="28" stroke-dasharray="2 3"/>
    <line class="traza vin-recta" pathLength="1" x1="94" y1="14" x2="94" y2="106"/>
    <path class="traza" pathLength="1" d="M70 34 Q94 22 118 34"/>
    <path class="traza" pathLength="1" d="M113 29 L119 35 L111 37"/>
    <text class="vin-t vin-chica" x="84" y="20">J</text>`,
  /* V · Representación: las bolas de ℓ³ y de ℓ^{3/2}, conjugadas por Hölder. */
  holder: () => `
    <path class="traza" pathLength="1" d="${esferaP(3, 92, 60, 40)}"/>
    <path class="traza vin-tenue" pathLength="1" d="${esferaP(1.5, 92, 60, 40)}"/>
    <line class="traza vin-eje" pathLength="1" x1="40" y1="60" x2="144" y2="60"/>
    <line class="traza vin-eje" pathLength="1" x1="92" y1="10" x2="92" y2="110"/>
    <text class="vin-t vin-chica" x="140" y="26">ℓ³</text>
    <text class="vin-t vin-chica" x="122" y="96">ℓ³ᐟ²</text>`
};

export function vineta(nombre, clase = 'vineta') {
  const fn = VINETAS[nombre];
  if (!fn) return '';
  return `<svg class="${clase}" viewBox="0 0 188 120" aria-hidden="true" focusable="false">
    <g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">${fn()}</g>
  </svg>`;
}

/* ------------------------------------------------------------ iconos */

const ICONOS = {
  luna: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>',
  sol: '<circle cx="12" cy="12" r="4.2"/><path d="M12 1.8v2.6M12 19.6v2.6M1.8 12h2.6M19.6 12h2.6M4.8 4.8l1.8 1.8M17.4 17.4l1.8 1.8M4.8 19.2l1.8-1.8M17.4 6.6l1.8-1.8"/>',
  estrella: '<path d="M12 2.6l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.9 6.2 20.1l1.4-6.4L2.7 9.3l6.5-.7z"/>',
  bien: '<path d="M4.5 12.5l4.8 4.8L19.5 7"/>',
  mal: '<path d="M6 6l12 12M18 6L6 18"/>',
  plegar: '<path d="M9 5.5l6.5 6.5L9 18.5"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/>',
  libro: '<path d="M3.5 5.2c3-1.2 5.9-1.2 8.5.6 2.6-1.8 5.5-1.8 8.5-.6v13.4c-3-1.1-5.9-1.1-8.5.6-2.6-1.7-5.5-1.7-8.5-.6zM12 5.8v13.4"/>',
  descarga: '<path d="M12 3.5v11.2M7.2 10l4.8 4.8 4.8-4.8M4.5 19.5h15"/>'
};

/* Los que se dibujan con trazo; el resto, con relleno. */
const DE_TRAZO = new Set(['sol', 'bien', 'mal', 'plegar', 'reloj', 'libro', 'descarga']);

export function icono(nombre, clase = '') {
  const cuerpo = ICONOS[nombre];
  if (!cuerpo) return '';
  /* La clase se arma fuera de la plantilla: la prueba de módulos lee los
     atributos de clase y solo entiende una variable suelta. */
  const clases = ['ico'].concat(DE_TRAZO.has(nombre) ? ['ico-trazo'] : [], clase ? [clase] : []).join(' ');
  return `<svg class="${clases}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${cuerpo}</svg>`;
}
