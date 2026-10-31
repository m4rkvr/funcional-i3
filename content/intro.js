/* ============================================================
   content/intro.js — la portadilla de la materia (apunte, §3.0)

   La notación (la misma de los formularios), el mapa de dependencias
   —el TikZ de a0_intro.tex, con sus mismas coordenadas en cm: las flechas
   dicen «se usa para demostrar»— y lo que el apunte mejorado cambia
   respecto al original del profesor.
   ============================================================ */

const r = String.raw;

export const NOTACION = [
  { sim: r`$X,Y$`, que: r`espacios normados sobre $\R$ (Banach $=$ normado completo)` },
  {
    sim: r`$X^*=\LC(X,\R)$, $\nmd{x^*}$`,
    que: r`dual topológico y norma dual $\nmd{x^*}=\sup_{\nm x\le1}|x^*(x)|$`
  },
  { sim: r`$X'$`, que: r`dual algebraico: todos los funcionales lineales, continuos o no` },
  {
    sim: r`$X^{**}$, $\delta_x$, $J$`,
    que: r`bidual $(X^*)^*$; evaluación $\delta_x(x^*)=x^*(x)$; inyección canónica $J(x)=\delta_x$`
  },
  {
    sim: r`$B,\ \Bs,\ \Bss$`,
    que: r`bolas unitarias **cerradas** de $X$, $X^*$, $X^{**}$ (como en la §3.4 del apunte)`
  },
  { sim: r`$B(x,r)$, $B_c(x,r)$`, que: r`bola abierta y bola cerrada de centro $x$ y radio $r$` },
  { sim: r`$\sxd$, $\sdx$`, que: r`topología débil en $X$ y débil* en $X^*$` },
  {
    sim: r`$x_\alpha\wto x$, $x^*_\alpha\wsto x^*$`,
    que: r`convergencia débil y débil*; $x_\alpha\to x$ es en norma («fuerte»)`
  },
  { sim: r`$\Adh^{\sigma}A$`, que: r`adherencia de $A$ para la topología débil (o débil*, según el contexto)` },
  { sim: r`$\ann M$`, que: r`anulador $\{x^*\in X^*:x^*(m)=0\ \forall m\in M\}$` },
  { sim: r`$X\iso Y$`, que: r`isométricamente isomorfos: biyección lineal que preserva la norma` },
  {
    sim: r`$\cz,\ \coo,\ c$`,
    que: r`sucesiones que tienden a $0$; sucesiones finitas; sucesiones convergentes`
  },
  { sim: r`$e_n$, $\uno_A$`, que: r`vector canónico; indicatriz de $A\subseteq\N$ (en $\ell^\infty$)` },
  { sim: r`$p,q$`, que: r`exponentes conjugados, $\frac1p+\frac1q=1$ ($p=1\leftrightarrow q=\infty$)` }
];

export const MAPA = {
  nodos: [
    { id: 'HB', ref: 'teo-3.2', txt: 'Teo 3.2 · HB analítico', x: 0, y: 0, tipo: 'res' },
    { id: 'C31', ref: 'cor-3.1', txt: 'Cor 3.1 · extensión', x: 3, y: 0.9, tipo: 'cor' },
    { id: 'C32', ref: 'cor-3.2', txt: r`Cor 3.2–3.3 · normante, $J$ isometría`, x: 3, y: -0.6, tipo: 'cor' },
    { id: 'C34', ref: 'cor-3.4', txt: r`Cor 3.4 · anula $Y$ cerrado`, x: 6.2, y: 0.9, tipo: 'cor' },
    { id: 'C356', ref: 'cor-3.5', txt: 'Cor 3.5–3.6 · densidad; Ker cerrado', x: 9.6, y: 0.9, tipo: 'cor' },
    { id: 'A9', ref: 'ej:a9-1', txt: r`A9.1 · $X^*$ sep. ⇒ $X$ sep.`, x: 9.6, y: -0.6, tipo: 'extra' },
    { id: 'Mk', ref: 'lema-minkowski', txt: 'Lema · Minkowski', x: 0, y: -2.4, tipo: 'res' },
    { id: 'T33', ref: 'teo-3.3', txt: 'Teo 3.3 · HB geométrico', x: 3, y: -2.4, tipo: 'res' },
    { id: 'C379', ref: 'cor-3.7', txt: 'Cor 3.7–3.9 · separación', x: 6.2, y: -2.4, tipo: 'cor' },
    { id: 'P32', ref: 'prop-3.2', txt: 'Prop 3.2 · Mazur', x: 9.6, y: -2.4, tipo: 'res' },
    { id: 'Tik', ref: null, txt: 'Tikhonov (I1)', x: 0, y: -4.4, tipo: 'fuera' },
    { id: 'T35', ref: 'teo-3.5', txt: 'Teo 3.5 · Banach–Alaoglu', x: 3, y: -4.4, tipo: 'res' },
    { id: 'C310', ref: 'cor-3.10', txt: r`Cor 3.10 · compactos débil*`, x: 6.2, y: -4.4, tipo: 'cor' },
    { id: 'P38', ref: 'prop-3.8', txt: r`Prop 3.8 · $B^*$ metrizable`, x: 9.6, y: -4.4, tipo: 'res' },
    { id: 'PCU', ref: null, txt: 'PCU (I2)', x: 12.4, y: -3.4, tipo: 'fuera' },
    { id: 'P367', ref: 'prop-3.6', txt: 'Prop 3.6–3.7 · acotación', x: 12.4, y: -5.2, tipo: 'res' },
    { id: 'Hel', ref: 'lema-3.2', txt: 'Lema 3.2 · Helly', x: 0, y: -6.6, tipo: 'res' },
    { id: 'Gol', ref: 'lema-3.3', txt: 'Lema 3.3 · Goldstine', x: 3, y: -6.6, tipo: 'res' },
    { id: 'Kak', ref: 'teo-3.8', txt: 'Teo 3.8 · Kakutani', x: 6.2, y: -6.6, tipo: 'res' },
    { id: 'C3112', ref: 'cor-3.11', txt: 'Cor 3.11–3.12 · Prop 3.10', x: 9.6, y: -6.6, tipo: 'cor' },
    { id: 'MP', ref: 'teo-3.9', txt: 'Teo 3.9 · Milman–Pettis', x: 6.2, y: -8.3, tipo: 'res' },
    { id: 'L34', ref: 'lema-3.4', txt: 'Lema 3.4 · diámetro', x: 3, y: -8.3, tipo: 'res' },
    { id: 'H6', ref: 'h6', txt: 'H6–H8 · subsucesiones, no reflexivos', x: 9.6, y: -8.3, tipo: 'extra' }
  ],
  flechas: [
    ['HB', 'C31'],
    ['HB', 'C32'],
    ['C31', 'C34'],
    ['C34', 'C356'],
    ['C34', 'A9'],
    ['C31', 'C32'],
    ['Mk', 'T33'],
    ['HB', 'T33'],
    ['T33', 'C379'],
    ['C379', 'P32'],
    ['Tik', 'T35'],
    ['T35', 'C310'],
    ['C310', 'P38'],
    ['PCU', 'P367'],
    ['PCU', 'C310'],
    ['C379', 'Hel'],
    ['Hel', 'Gol'],
    ['Gol', 'Kak'],
    ['T35', 'Kak'],
    ['Kak', 'C3112'],
    ['Gol', 'L34'],
    ['L34', 'MP'],
    ['Kak', 'MP'],
    ['C3112', 'H6'],
    ['P38', 'H6'],
    ['P32', 'C3112']
  ]
};

export const CAMBIOS = r`- **Demostraciones nuevas**: todo lo que el apunte deja como «Ejercicio» (Prop. 3.4, 3.5, 3.7, recíproca del Cor. 3.10, Cor. 3.11, Teo. 3.11, 3.13 y 3.14), más todos los ejercicios de las listas de la §3 y de las ayudantías 9–10.
- **Demostraciones reordenadas**: Hahn–Banach separa el «paso de una dimensión» (Lema 3.2.A) del argumento de Zorn; el Teo. 3.3 aísla el funcional de Minkowski en un lema; Milman–Pettis y Kakutani están escritos paso a paso.
- **Cuatro enunciados corregidos** (ver la sección de erratas): Cor. 3.7 (desigualdad estricta), Cor. 3.9 (faltan «cerrados»), Prop. 3.7(b) (requiere $X$ Banach) y Ej. 3.4.1 (es falso tal como está; se da contraejemplo y versión correcta).
- **Extras H1–H9** (en tinta azul en esta página): hechos que se usan en problemas de prueba y que el apunte no enuncia, por ejemplo la fórmula de distancia a un hiperplano, el lema de Mazur, la convergencia débil en espacios concretos o qué espacios no son reflexivos y por qué.`;
