/* ============================================================
   content/memoria.js — los problemas agrupados por jugada

   Misma forma que en integracion-i3. Los 38 problemas de la página —los
   20 ejercicios y los 18 de los simulacros— en SIETE GRUPOS, uno por
   jugada; cada problema está en uno solo. Cada grupo trae lo que hay que
   tener: mantra, cómo reconocerlo (`detector`), la imagen, el esqueleto
   de la solución, las fórmulas que conviene tener anotadas con «cuándo»
   se usa cada una, cómo se encadenan, las trampas y el parentesco.
   Después, cada problema en su tarjeta de gol (GOLES): qué tener, la
   jugada, la línea que lo resuelve y el ojo; `h` son las herramientas
   del mapa de relaciones (HERRAMIENTAS: las columnas, por capítulo).

   Un problema se nombra 'ej:<id>' (ejercicio) o 'sim:<id>' (problema de
   simulacro). Todo esto es nuestro: es nota de estudio.
   ============================================================ */

const r = String.raw;

/* Las columnas del mapa. Los nombres van sin TeX: salen en un title. */
export const HERRAMIENTAS = [
  { id: 'receta',    tema: '3.1', corto: 'Norma',   nombre: 'Cota + extremal (Teo 3.1)', ref: 'teo-3.1' },
  { id: 'hb',        tema: '3.2', corto: 'HB',      nombre: 'Hahn–Banach analítico (Teo 3.2)', ref: 'teo-3.2' },
  { id: 'anula',     tema: '3.2', corto: 'Anula',   nombre: 'Anular un subespacio cerrado (Cor 3.4)', ref: 'cor-3.4' },
  { id: 'densidad',  tema: '3.2', corto: 'Denso',   nombre: 'Criterio de densidad (Cor 3.5)', ref: 'cor-3.5' },
  { id: 'nucleo',    tema: '3.2', corto: 'Ker',     nombre: 'Núcleo cerrado o denso (Cor 3.6)', ref: 'cor-3.6' },
  { id: 'distancia', tema: '3.2', corto: 'Dist',    nombre: 'Distancias por dualidad (H1)', ref: 'h1a' },
  { id: 'separa',    tema: '3.2', corto: 'Separa',  nombre: 'Separación de convexos (Teo 3.3, Cor 3.7–3.9)', ref: 'teo-3.3' },
  { id: 'debil',     tema: '3.3', corto: 'Débil',   nombre: 'Débil: contra todo x* (Def 3.1)', ref: 'def-3.1' },
  { id: 'mazur',     tema: '3.3', corto: 'Mazur',   nombre: 'Mazur: convexo cerrado es débil cerrado (Prop 3.2)', ref: 'prop-3.2' },
  { id: 'pcu',       tema: '3.3', corto: 'PCU',     nombre: 'Acotación por el PCU (Prop 3.6–3.7)', ref: 'prop-3.6' },
  { id: 'alaoglu',   tema: '3.3', corto: 'Alaoglu', nombre: 'Banach–Alaoglu y metrizabilidad (Teo 3.5, Prop 3.8)', ref: 'teo-3.5' },
  { id: 'concretos', tema: '3.3', corto: 'H4',      nombre: 'Los ejemplos de siempre: e_n, t^n (H4)', ref: 'h4' },
  { id: 'kakutani',  tema: '3.4', corto: 'Refl',    nombre: 'Reflexividad: Kakutani, herencia (Teo 3.8, Cor 3.12, Prop 3.10)', ref: 'teo-3.8' },
  { id: 'uconv',     tema: '3.4', corto: 'U.conv',  nombre: 'Convexidad uniforme (Teo 3.9, H9)', ref: 'teo-3.9' },
  { id: 'holder',    tema: '3.5', corto: 'Repr',    nombre: 'Representar un dual (Teo 3.12–3.13)', ref: 'teo-3.12' }
];

export const METODO = [
  { titulo: 'Primero el grupo, después los problemas',
    md: r`Antes de mirar un problema, lee el **mantra** y **cómo reconocerlo**: la jugada es lo que se repite de un problema a otro, y es lo que hay que poder sacar en la prueba.` },
  { titulo: 'Copia las fórmulas a mano',
    md: r`Las fórmulas de cada grupo, con su «cuándo», son las que conviene tener en la punta de los dedos. Escribirlas es la mitad de memorizarlas; están también en la hoja de fórmulas, al final.` },
  { titulo: 'Tapa y recita',
    md: r`Con **Tapar** queda solo el título de cada tarjeta: recita qué hay que tener, la jugada y el gol; después destapa y compara.` },
  { titulo: 'Anota en papel lo que costó',
    md: r`La página no guarda nada. Anota en papel (o en las notas propias del formulario legal) las tarjetas que costaron, y repítelas al día siguiente.` },
  { titulo: 'La víspera, solo mantras y trampas',
    md: r`El lunes 9, una pasada por los siete mantras y las trampas. Nada nuevo.` }
];

export const GRUPOS = [
  { id: 'A', nombre: 'Normar',
    titulo: r`La norma de un funcional: cota y extremal`,
    mantra: r`Una norma dual son dos mitades: la **cota** $|x^*(x)|\le\kappa\nm x$ y el **extremal**, una sucesión de la bola donde $x^*$ llega a $\kappa$. Si el extremal ideal no es admisible, se aproxima y se escribe el $\eps$.`,
    detector: [
      r`«Calcule $\nmd{x^*}$» o «determine la norma».`,
      r`Un funcional integral $\int\rho\,x$ o una suma $\sum a_kx(t_k)$ en $C[a,b]$.`,
      r`«Continuo para una norma y no para otra», «converge puntualmente pero no en norma».`
    ],
    imagen: r`Una balanza: de un lado la cota, que nunca se pasa; del otro el extremal, que la alcanza o se le acerca tanto como se quiera.`,
    esqueleto: [
      r`Cota: $|x^*(x)|\le\kappa\nm x$ para todo $x$.`,
      r`Extremal: $x$ con $\nm x\le1$ y $x^*(x)=\kappa$, o $x_k$ con $x^*(x_k)\to\kappa$ (el «signo del núcleo», suavizado o truncado).`,
      r`Si no hay cota: una sucesión de la bola con $|x^*(x_k)|\to\infty$.`
    ],
    formulas: [
      { nombre: 'Norma dual: dos mitades', ref: 'def-dual',
        tex: r`$$\begin{gathered}|x^*(x)|\le\kappa\nm x\ \ \forall x\\ \exists\,\nm{x_k}\le1:\ x^*(x_k)\to\kappa\end{gathered}$$`,
        cuando: r`Siempre que piden una norma dual: las dos mitades, por escrito.` },
      { nombre: 'Funcional integral', ref: 'teo-3.1',
        tex: r`$$\Big\|x\mapsto\int_0^1\rho\,x\Big\|_*=\nm\rho_{L^1},\qquad x_\eps=\frac{\rho_c}{|\rho_c|+\eps}$$`,
        cuando: r`Núcleos $\rho\in L^1$ en $C[0,1]$: el extremal $\sgn\rho$ se suaviza.` },
      { nombre: r`Hölder en $\R^d$`, ref: 'teo-3.11',
        tex: r`$$\sup_{\nm x_p\le1}\langle c,x\rangle=\nm c_q,\qquad x_i=\frac{\sgn(c_i)\,|c_i|^{q-1}}{\nm c_q^{q-1}}$$`,
        cuando: r`Funcionales en $(\R^d,\nm\cdot_p)$ y en $\ell^p$.` }
    ],
    cadena: r`Cota (triangular o Hölder) → extremal ideal ($\sgn$ del núcleo) → ¿es admisible? Si no: suavizar ($\rho_c/(|\rho_c|+\eps)$), truncar o poligonal → escribir el $\eps$.`,
    trampas: [
      r`El extremal ideal casi nunca es admisible: $\sgn\rho$ no es continuo y $\sgn(y)$ no está en $c_0$.`,
      r`$\nmd{\psi_n-\delta_1}\ne\nmd{\psi_n}-\nmd{\delta_1}$: la norma de una diferencia se calcula, no se resta.`,
      r`«Calcule la norma» de algo discontinuo: la respuesta es «no es acotado», con la sucesión a la vista.`
    ],
    parentesco: r`El [[ej:ej-3.1.4|Ej 3.1.4]] y el [[sim:sim-1-p2|Simulacro 1 · P2]] son el mismo cálculo con núcleos distintos: uno oscila ($\wsto0$), el otro se concentra ($\wsto\delta_1$). Con el núcleo en $\ell^1$ es la jugada B.`,
    items: ['ej:ej-3.1.1', 'ej:ej-3.1.2', 'ej:ej-3.1.3', 'ej:ej-3.1.4', 'ej:e13', 'sim:sim-1-p2'] },

  { id: 'B', nombre: 'Representar',
    titulo: r`Quién es $X^*$: evaluar en la base y cerrar por densidad`,
    mantra: r`Para saber quién es $X^*$: **evalúa en la base** ($y_i=x^*(e_i)$), **acota** con Hölder, **alcanza** con el extremal truncado y **cierra por densidad** de las sucesiones finitas.`,
    detector: [
      r`«Pruebe que $X^*\iso Y$» o «toda $x^*$ es de la forma $L_y$».`,
      r`$\ell^p$, $c_0$, $\ell^1$ y las sumas $\sum_iy_ix_i$.`,
      r`«Concluya que $X$ (no) es reflexivo».`
    ],
    imagen: r`Un espejo con marco: $y\mapsto L_y$ copia $\ell^q$ dentro del dual; la densidad dice que el espejo no deja nada afuera.`,
    esqueleto: [
      r`$L_y\in X^*$ con $\nmd{L_y}\le\nm y$ (Hölder).`,
      r`Extremal truncado: $\nmd{L_y}=\nm y$.`,
      r`Dado $x^*$, $y_i=x^*(e_i)$; el mismo extremal da $\nm y\le\nmd{x^*}$.`,
      r`$x^*=L_y$ en $\coo$, que es denso: $x^*=L_y$.`
    ],
    formulas: [
      { nombre: r`Dual de $\ell^p$`, ref: 'teo-3.12',
        tex: r`$$(\ell^p)^*\iso\ell^q,\qquad L_y(x)=\sum_iy_ix_i,\qquad\nmd{L_y}=\nm y_q$$`,
        cuando: r`$1\le p<\infty$ (con $p=1$, $q=\infty$).` },
      { nombre: 'Dual de $c_0$', ref: 'teo-3.13',
        tex: r`$$\cz^*\iso\ell^1,\qquad x^{(n)}=\sum_{i\le n}\sgn(y_i)\,e_i$$`,
        cuando: r`El extremal se trunca: $\sgn(y)\notin c_0$.` },
      { nombre: 'Separabilidad',
        tex: r`$$X^*\ \text{separable}\imp X\ \text{separable}$$`,
        cuando: r`Para ver que $(\ell^\infty)^*\ncong\ell^1$ (A9.1 y A9.2).` }
    ],
    cadena: r`$y_i=x^*(e_i)$ → Hölder (cota) → truncar (extremal) → densidad de $\coo$ (sobreyectividad) → isometría.`,
    trampas: [
      r`En $\ell^\infty$ el último paso falla: $\coo$ no es denso, y por eso $(\ell^\infty)^*\supsetneq\ell^1$ (límites de Banach).`,
      r`Reflexivo exige la $J$ **canónica**: no basta $(\ell^p)^{**}\iso\ell^p$.`,
      r`Sin la convergencia absoluta de $\sum_ix_iy_i$ no se puede reordenar ni pasar al límite.`
    ],
    parentesco: r`[[ej:i1-2026-1-ej3|I1 2026-1 · Ej 3]] y [[sim:sim-1-p1|Simulacro 1 · P1]] son el [[teo-3.13|Teo 3.13]] casi palabra por palabra; [[sim:sim-5-p1|Simulacro 5 · P1]] es lo mismo en $\ell^p$, con Hölder.`,
    items: ['ej:i1-2026-1-ej3', 'sim:sim-1-p1', 'ej:a9-2', 'sim:sim-5-p1', 'ej:ej-3.3.6'] },

  { id: 'C', nombre: 'Extender y anular',
    titulo: r`Hahn–Banach analítico: definir donde es fácil y extender`,
    mantra: r`Si piden **un funcional que haga algo**, se define donde es fácil —una recta, un subespacio— y se **extiende** con la misma norma. Si piden **anular** un subespacio cerrado, el Cor 3.4 lo hace con $\nm T=1$ y $T(x_0)=d$.`,
    detector: [
      r`«Existe $x^*\in X^*$ tal que…».`,
      r`«$Y$ es denso», «$\Ker\ell$ es cerrado», «hiperplano».`,
      r`Distancias a subespacios o a hiperplanos; límites de Banach.`
    ],
    imagen: r`Una regla apoyada en $Y$ que se levanta hasta $x_0$: vale $0$ sobre $Y$ y $d$ en $x_0$, sin inclinarse más de lo que la norma permite.`,
    esqueleto: [
      r`Elegir el subespacio y el valor ($\ell_0(y+tx_0)=t$, $\ell_0(tx_0)=t\nm{x_0}$, el $\lim$ en $c$…).`,
      r`Acotarlo: $|\ell_0|\le C\nm\cdot$ (aquí entra la distancia).`,
      r`Extender (Cor 3.1, o el Teo 3.2 bajo una sublineal).`,
      r`Leer en la extensión lo que se pedía.`
    ],
    formulas: [
      { nombre: 'Cor 3.4, normalizado', ref: 'cor-3.4',
        tex: r`$$Y=\Adh Y,\ x_0\notin Y\imp\exists\,T:\ \nm T=1,\ T|_Y=0,\ T(x_0)=d$$`,
        cuando: r`Separar un punto de un subespacio cerrado.` },
      { nombre: 'Distancia dual', ref: 'h1a',
        tex: r`$$\dist(x_0,Y)=\max_{T\in\ann Y,\ \nm T\le1}T(x_0)$$`,
        cuando: r`Calcular o acotar distancias; el máximo siempre se alcanza.` },
      { nombre: 'Distancia a un hiperplano', ref: 'h1b',
        tex: r`$$\dist(x_0,\Ker f)=\frac{|f(x_0)|}{\nmd f}$$`,
        cuando: r`Hiperplanos cerrados; se alcanza sii $f$ alcanza su norma.` }
    ],
    cadena: r`Subespacio → funcional en él → cota (la distancia) → extensión (Cor 3.1) → anulación (Cor 3.4) → densidad (Cor 3.5) o núcleo (Cor 3.6).`,
    trampas: [
      r`El Cor 3.4 necesita $Y$ cerrado: si no lo es, se aplica a $\Adh Y$.`,
      r`La extensión puede no ser única ($\ell^1$ en $\R^2$).`,
      r`En los límites de Banach con $\limsup$, la continuidad sale de $L\le p\le\nm\cdot_\infty$.`
    ],
    parentesco: r`El [[ej:ej-3.2.1|Ej 3.2.1]] y el [[sim:sim-5-p2|Simulacro 5 · P2]] construyen un límite de Banach por los dos caminos: anular $\Adh\{x-Sx\}$ o extender el $\lim$ bajo el $\limsup$.`,
    items: ['ej:ej-3.2.1', 'sim:sim-5-p2', 'ej:a9-1', 'ej:a10-1', 'ej:i2-2026-1-ej1', 'sim:sim-1-p3'] },

  { id: 'D', nombre: 'Separar',
    titulo: r`Hahn–Banach geométrico: un hiperplano entre los convexos`,
    mantra: r`Si un punto (o un convexo) **no está** en un convexo, hay un **hiperplano cerrado** entre ellos. El corolario que se usa es el que tiene las hipótesis que se pueden verificar.`,
    detector: [
      r`«Existe $x^*$ con $x^*(x_0)<\alpha\le x^*(x)$».`,
      r`Conos, Farkas, «exactamente una de las alternativas tiene solución».`,
      r`«Convexo cerrado $=$ intersección de semiespacios».`
    ],
    imagen: r`Una hoja de papel entre dos piedras; si una es compacta y la otra cerrada, cabe una banda entera.`,
    esqueleto: [
      r`Verificar convexidad, cerradura, interior o compacidad.`,
      r`Elegir: Cor 3.8 (punto–cerrado), Cor 3.7 (con interior), Cor 3.9 (compacto–cerrado).`,
      r`Leer el signo de $x^*$ en el problema (en un cono, $\alpha\le0$ y $x^*\ge0$).`
    ],
    formulas: [
      { nombre: 'Punto vs. convexo cerrado', ref: 'cor-3.8',
        tex: r`$$x^*(x_0)<\alpha\le x^*(x)\qquad\forall x\in C$$`,
        cuando: r`Lo más usado: $C$ convexo cerrado, $x_0\notin C$.` },
      { nombre: 'Funcional de Minkowski', ref: 'lema-minkowski',
        tex: r`$$p(x)=\inf\{t>0:x\in tC\},\qquad 0\le p(x)\le\frac{\nm x}r,\qquad C=\{p<1\}$$`,
        cuando: r`Para demostrar el Teo 3.3 desde el Teo 3.2.` },
      { nombre: 'Separación estricta', ref: 'cor-3.9',
        tex: r`$$x^*(x_1)\le\alpha<\beta\le x^*(x_2)$$`,
        cuando: r`Dos convexos **cerrados** disjuntos, uno compacto.` }
    ],
    cadena: r`Minkowski $p$ sublineal → HB bajo $p$ (Teo 3.3) → Cor 3.7 → Cor 3.8 → Cor 3.9 → semiespacios (A10.2) → Mazur.`,
    trampas: [
      r`La desigualdad estricta del Cor 3.7 vale solo en $\Int C_1$ (errata del apunte).`,
      r`El Cor 3.9 necesita los dos cerrados (errata del apunte).`,
      r`En un cono el separador se puede escalar: de ahí sale $\alpha\le0$.`
    ],
    parentesco: r`El [[sim:sim-3-p1|Simulacro 3 · P1]] es la demostración del [[teo-3.3|Teo 3.3]]; el [[sim:sim-3-p2|Simulacro 3 · P2]] (Farkas) y [[ej:a10-2|A10.2]] son su uso más directo.`,
    items: ['ej:a10-2', 'sim:sim-3-p1', 'sim:sim-3-p2'] },

  { id: 'E', nombre: 'Débil y fuerte',
    titulo: r`Débil contra todo $x^*$, débil* puntual: probar o refutar`,
    mantra: r`Débil es **contra todo $x^*$**; débil* es **puntual**. Para ver que algo converge débil se representa el dual; para ver que no, basta **un** funcional que no converja, o un límite imposible.`,
    detector: [
      r`$e_n$, $t^n$, $\sin(nt)$, sumas parciales $\sum_{i\le n}e_i$.`,
      r`«¿Es débil (débil*) cerrado?», «¿converge débilmente?».`,
      r`Operadores «débil–débil continuos».`
    ],
    imagen: r`Una ola que se va al infinito ($e_n$): cada observador fijo $y$ la ve apagarse ($y_n\to0$), pero la ola sigue midiendo 1.`,
    esqueleto: [
      r`Representar el dual del espacio (§3.5).`,
      r`Probar contra un $x^*$ genérico, o exhibir el $x^*$ que falla.`,
      r`Para «no es cerrado»: una sucesión (o red) del conjunto con límite fuera.`,
      r`Mazur: un convexo cerrado **sí** es débil cerrado.`
    ],
    formulas: [
      { nombre: 'Débil y débil*', ref: 'def-3.1',
        tex: r`$$\begin{gathered}x_n\wto x\iff x^*(x_n)\to x^*(x)\ \ \forall x^*\in X^*\\ x_n^*\wsto x^*\iff x_n^*(x)\to x^*(x)\ \ \forall x\in X\end{gathered}$$`,
        cuando: r`Siempre: es la definición.` },
      { nombre: 'Los ejemplos de siempre', ref: 'h4',
        tex: r`$$\begin{gathered}e_n\wto0\ \text{en}\ \ell^p\ (1<p<\infty)\ \text{y en}\ \cz\\ e_n\not\wto\ \text{en}\ \ell^1,\qquad t^n\not\wto\ \text{en}\ C[0,1]\end{gathered}$$`,
        cuando: r`Contraejemplos y «no es reflexivo».` },
      { nombre: 'Mazur', ref: 'prop-3.2',
        tex: r`$$C\ \text{convexo}\imp\Adh C=\Adh^{\sxd}C$$`,
        cuando: r`Pasar de débil a fuerte con combinaciones convexas.` }
    ],
    cadena: r`Def 3.1 → representar $X^*$ (§3.5) → probar o refutar contra $x^*$ → Mazur (convexos) → Prop 3.3 (los abiertos débiles contienen rectas).`,
    trampas: [
      r`Las sucesiones no bastan para «débil cerrado» en general: redes, o Mazur si es convexo.`,
      r`$\nm{x_n}=1$ y $x_n\wto x$ no da $\nm x=1$: solo $\nm x\le\liminf\nm{x_n}$.`,
      r`$e_n\wsto0$ en $\ell^1=\cz^*$ pero no débilmente.`
    ],
    parentesco: r`El [[ej:ej-3.3.10|Ej 3.3.10]] y el [[sim:sim-6-p2|Simulacro 6 · P2]] son Schur: en $\ell^1$ las sucesiones débiles convergen en norma, y por eso $e_n$ no converge débil ahí ([[sim:sim-2-p2|Simulacro 2 · P2]]).`,
    items: ['ej:ej-3.3.5', 'ej:ej-3.3.10', 'sim:sim-2-p2', 'sim:sim-2-p3', 'sim:sim-6-p2', 'sim:sim-5-p3'] },

  { id: 'F', nombre: 'Acotar y compactar',
    titulo: r`El PCU donde haya completitud; Alaoglu en el dual`,
    mantra: r`**Acotar**: una sucesión débil(*) convergente es acotada por el PCU, aplicado donde haya completitud. **Compactar**: la bola dual es débil* compacta (Alaoglu) y, si $X$ es separable, toda sucesión acotada del dual tiene una subsucesión débil* convergente.`,
    detector: [
      r`«Pruebe que $\sup_n\nm{x_n}<\infty$».`,
      r`«Existe una subsucesión convergente».`,
      r`Mínimos de una función en un dual.`
    ],
    imagen: r`Una caja cerrada (la bola dual): por más que se agiten las sucesiones adentro, alguna subsucesión se queda quieta.`,
    esqueleto: [
      r`¿Dónde está la completitud? En $X^*$ siempre; en $X$ si es Banach.`,
      r`PCU sobre la familia correcta ($J(x_n)$ o las $x_n^*$).`,
      r`Compacidad: Alaoglu, y la metrizabilidad si $X$ es separable (diagonal).`,
      r`s.c.i. débil* y compacidad débil* dan el mínimo.`
    ],
    formulas: [
      { nombre: 'Sucesiones débiles', ref: 'prop-3.6',
        tex: r`$$x_n\wto x\imp\sup_n\nm{x_n}<\infty,\qquad\nm x\le\liminf_n\nm{x_n}$$`,
        cuando: r`No hace falta que $X$ sea Banach: el PCU va en $X^*$.` },
      { nombre: 'Banach–Alaoglu', ref: 'teo-3.5',
        tex: r`$$\Bs=\{\nmd{x^*}\le1\}\ \text{es}\ \sdx\text{-compacta}$$`,
        cuando: r`Existencia de límites débil* y de mínimos en duales.` },
      { nombre: 'Metrizabilidad', ref: 'prop-3.8',
        tex: r`$$d(x^*,y^*)=\sum_n2^{-n}\,|(x^*-y^*)(x_n)|$$`,
        cuando: r`$X$ separable: subsucesiones por el argumento diagonal.` }
    ],
    cadena: r`PCU (I2) → Prop 3.6–3.7 → Alaoglu (Tikhonov) → Prop 3.8 (separable) → subsucesiones → mínimos.`,
    trampas: [
      r`La Prop 3.7 necesita $X$ Banach; la 3.6 no.`,
      r`Alaoglu da compacidad, no compacidad **secuencial**: eso es la Prop 3.8.`,
      r`El Ej 3.4.1 del apunte es falso: la continuidad fuerte no basta para el mínimo en un dual.`
    ],
    parentesco: r`El [[sim:sim-2-p1|Simulacro 2 · P1]] y [[ej:a8-2|A8.2]] son la [[prop-3.6|Prop 3.6]] con y sin completitud de $X$; el [[ej:ej-3.4.1|Ej 3.4.1]] y el [[sim:sim-6-p3|Simulacro 6 · P3]] son el mismo mínimo en un dual.`,
    items: ['sim:sim-2-p1', 'ej:a8-2', 'sim:sim-4-p2', 'ej:ej-3.4.1', 'sim:sim-6-p3'] },

  { id: 'G', nombre: 'Reflexividad',
    titulo: r`Kakutani, la herencia y lo que la niega`,
    mantra: r`**Reflexivo** $\iff$ la bola es **débil compacta** (Kakutani). Se hereda a los subespacios cerrados y al dual; la da gratis la convexidad uniforme; la niegan un $x^*$ que no alcanza su norma, una sucesión acotada sin subsucesión débil o un $c_0$ adentro.`,
    detector: [
      r`«Pruebe que $X$ (no) es reflexivo».`,
      r`«Existe un mínimo», «existe la mejor aproximación».`,
      r`Normas uniformemente convexas; Helly o Goldstine.`
    ],
    imagen: r`Un espejo perfecto: $J$ refleja $X$ en $X^{**}$ sin que sobre nada.`,
    esqueleto: [
      r`Para «sí»: Milman–Pettis, Cor 3.12, Prop 3.10, o ver que $J$ es sobre.`,
      r`Para «no»: James (H7), $e_n$ o $t^n$ (H4, H6), la separabilidad, o un $c_0$ adentro (Cor 3.12).`,
      r`Para mínimos: subnivel débil compacto (Kakutani y Mazur) y s.c.i. débil.`
    ],
    formulas: [
      { nombre: 'Kakutani', ref: 'teo-3.8',
        tex: r`$$J(X)=X^{**}\iff B\ \text{es}\ \sxd\text{-compacta}$$`,
        cuando: r`Mínimos y subsucesiones débiles en reflexivos.` },
      { nombre: 'Herencia', ref: 'cor-3.12',
        tex: r`$$\begin{gathered}X\ \text{refl.},\ X_0=\Adh X_0\imp X_0\ \text{refl.}\\ X\ \text{refl.}\iff X^*\ \text{refl.}\end{gathered}$$`,
        cuando: r`Para «no es reflexivo», por contrarrecíproco.` },
      { nombre: 'Paralelogramo', ref: 'teo-3.9',
        tex: r`$$\Big\|\frac{x+y}2\Big\|^2+\Big\|\frac{x-y}2\Big\|^2=\frac{\nm x^2+\nm y^2}2$$`,
        cuando: r`Hilbert $\imp$ uniformemente convexo $\imp$ reflexivo.` }
    ],
    cadena: r`Helly → Goldstine → Kakutani → Cor 3.11 (compactos débiles) → Cor 3.12 y Prop 3.10 (herencia) → mínimos; aparte, Milman–Pettis.`,
    trampas: [
      r`Reflexivo exige la $J$ canónica (el espacio de James).`,
      r`En Goldstine, $\alpha_i=x^{**}(x_i^*)$ (errata del apunte).`,
      r`La mejor aproximación puede no existir en $C[0,1]$.`
    ],
    parentesco: r`El [[ej:ej-3.4.2|Ej 3.4.2]] y el [[sim:sim-3-p3|Simulacro 3 · P3]] son el mismo mínimo; el [[sim:sim-6-p1|Simulacro 6 · P1]] demuestra el Kakutani que usan.`,
    items: ['ej:e11', 'ej:e12', 'ej:ej-3.4.2', 'sim:sim-3-p3', 'sim:sim-4-p1', 'sim:sim-4-p3', 'sim:sim-6-p1'] }
];

/* La tarjeta de cada problema. */
export const GOLES = {
  'ej:ej-3.1.1': {
    tener: [r`Una base de Hamel $\{e_i\}$ (Zorn), infinita si $\dim X=\infty$.`],
    jugada: [r`Elegir $e_{i_1},e_{i_2},\dots$ en la base.`, r`Definir $\ell(e_{i_n})=n\nm{e_{i_n}}$ y $\ell=0$ en el resto; extender linealmente.`],
    gol: r`$$\ell\Big(\frac{e_{i_n}}{\nm{e_{i_n}}}\Big)=n\to\infty$$`,
    ojo: r`En dimensión finita todo lineal es continuo: el ejemplo necesita $\dim X=\infty$.`,
    h: ['receta'] },
  'ej:ej-3.1.2': {
    tener: [r`La cota $|f(0)|\le\nm f_\infty$ y $f\equiv1$.`, r`Picos $f_n=(1-nt)^+$.`],
    jugada: [r`Con $\nm\cdot_\infty$: $\nmd{\delta_0}=1$.`, r`Con $\nm\cdot_{L^1}$: $\nm{f_n}_1=\frac1{2n}$ y $\delta_0f_n=1$.`],
    gol: r`$$\frac{|\delta_0f_n|}{\nm{f_n}_{L^1}}=2n\to\infty$$`,
    ojo: r`«Calcule la norma» en el caso discontinuo: se responde que no es acotado, con la sucesión.`,
    h: ['receta', 'nucleo'] },
  'ej:ej-3.1.3': {
    tener: [r`La cota $\nm x_\infty\nm\rho_1$.`, r`$\rho_c$ continua con $\nm{\rho-\rho_c}_1\le\eps$.`],
    jugada: [r`Extremal ideal $\sgn\rho$: no es continuo.`, r`Suavizar: $x_\eps=\rho_c/(|\rho_c|+\eps)$, de norma $\le1$.`],
    gol: r`$$\ell_\rho(x_\eps)\ge\nm\rho_1-3\eps$$`,
    ojo: r`La norma puede no alcanzarse: $\rho=\uno_{[0,\frac12]}-\uno_{(\frac12,1]}$.`,
    h: ['receta'] },
  'ej:ej-3.1.4': {
    tener: [r`$\nmd{x_n^*}=\int_0^1|\sin n\pi t|\,dt=\frac2\pi$ (Ej 3.1.3).`, r`Integración por partes en polinomios; Weierstrass.`],
    jugada: [r`$x_n^*(p)=O(1/n)$ para cada polinomio.`, r`Densidad y cota uniforme: $x_n^*(x)\to0$ para todo $x$.`],
    gol: r`$$x_n^*\wsto0,\qquad\nmd{x_n^*}=\tfrac2\pi\not\to0$$`,
    ojo: r`Sin la cota uniforme $\nmd{x_n^*}\le\frac2\pi$ no se pasa de polinomios a todo $C[0,1]$.`,
    h: ['receta', 'debil', 'pcu'] },
  'ej:e13': {
    tener: [r`$(\R^2,\nm\cdot_1)^*=(\R^2,\nm\cdot_\infty)$ (Teo 3.11).`, r`Cor 3.1: extensión de igual norma.`],
    jugada: [r`$\ell_0(t,0)=t$ tiene norma $1$ en el eje.`, r`Toda extensión es $(a,b)\mapsto a+cb$; su norma es $\max\{1,|c|\}$.`],
    gol: r`$$\nm{(1,c)}_\infty=1\iff|c|\le1$$`,
    ojo: r`Con $\nm\cdot_2$ la extensión es única ($c=0$): la bola dual es estrictamente convexa.`,
    h: ['receta', 'hb'] },
  'sim:sim-1-p2': {
    tener: [r`$\rho_n=nt^{n-1}\ge0$ con $\int_0^1\rho_n=1$.`, r`La continuidad de $x$ en $t=1$.`],
    jugada: [r`$\nmd{\psi_n}=1$ con $x\equiv1$.`, r`$\psi_n(x)-x(1)=\int\rho_n(x-x(1))$: cerca de 1 es chico, lejos $\rho_n$ no tiene masa.`, r`La carpa $x_k$ ($1$ hasta $1-\frac1k$, luego hasta $-1$) da la norma 2.`],
    gol: r`$$\psi_n\wsto\delta_1\qquad\text{pero}\qquad\nmd{\psi_n-\delta_1}=2$$`,
    ojo: r`$\nmd{\psi_n-\delta_1}$ no es $\nmd{\psi_n}-\nmd{\delta_1}$: hay que construir el extremal.`,
    h: ['receta', 'debil'] },

  'ej:i1-2026-1-ej3': {
    tener: [r`$x^{(N)}=\sum_{n\le N}\sgn(y_n)e_n\in\cz$, $y_n=u(e_n)$.`, r`Las truncadas convergen a $x$ en $\cz$.`],
    jugada: [r`(a) $\cz$ cerrado por convergencia uniforme.`, r`(c) continuidad de $u$ y densidad de $\coo$.`, r`(b) extremal truncado y Hölder $\ell^\infty$–$\ell^1$.`],
    gol: r`$$\nm u=\sum_n|u(e_n)|$$`,
    ojo: r`$\sgn(y)$ entero no está en $\cz$: se trunca.`,
    h: ['holder', 'receta'] },
  'sim:sim-1-p1': {
    tener: [r`La receta de tres pasos del Teo 3.13.`, r`$f(x)=\sum_i2^{-i}x_i$.`],
    jugada: [r`$L_y\in\cz^*$ con $\nmd{L_y}=\nm y_1$.`, r`$y_i=x^*(e_i)\in\ell^1$ y $x^*=L_y$ por densidad.`, r`$f(x)=1$ obligaría a $x_i=1$ para todo $i$, que no está en $\cz$.`],
    gol: r`$$f(x)=\sum_i2^{-i}x_i<1=\nmd f\qquad\forall x\in B_{\cz}$$`,
    ojo: r`Para «$c_0$ no es reflexivo» se cita James (H7) o el Cor 3.12.`,
    h: ['holder', 'receta', 'kakutani'] },
  'ej:a9-2': {
    tener: [r`$(\ell^1)^*\iso\ell^\infty$ (Teo 3.12 con $p=1$).`, r`A9.1: $X^*$ separable $\imp X$ separable.`],
    jugada: [r`La isometría $y\mapsto L_y$ y su sobreyectividad.`, r`Si $(\ell^\infty)^*\iso\ell^1$, sería separable y $\ell^\infty$ también: absurdo.`],
    gol: r`$$\{\uno_A:A\subseteq\N\}\ \text{están a distancia}\ 1\ \text{entre sí}$$`,
    ojo: r`Ese conjunto no numerable con distancias 1 es lo que impide que $\ell^\infty$ sea separable.`,
    h: ['holder', 'anula'] },
  'sim:sim-5-p1': {
    tener: [r`Hölder y su caso de igualdad.`, r`La densidad de $\coo$ en $\ell^p$ ($p<\infty$).`],
    jugada: [r`$\nmd{L_y}=\nm y_q$ con $x_i=\sgn(y_i)|y_i|^{q-1}$.`, r`$y_i=x^*(e_i)$; $x^*=L_y$ por densidad.`, r`$J$ es sobre: todo $\Phi\in(\ell^p)^{**}$ es una evaluación.`],
    gol: r`$$x_i=\sgn(y_i)|y_i|^{q-1}\ \Rightarrow\ L_y(x)=\nm y_q\,\nm x_p$$`,
    ojo: r`Reflexivo exige la $J$ canónica: no basta $(\ell^p)^{**}\iso\ell^p$.`,
    h: ['holder', 'kakutani'] },
  'ej:ej-3.3.6': {
    tener: [r`Un funcional del producto se parte: $\varphi(x,y)=\varphi(x,0)+\varphi(0,y)$.`],
    jugada: [r`$x^*=\varphi(\cdot,0)$ e $y^*=\varphi(0,\cdot)$ son continuos.`, r`La norma dual se calcula con la norma que lleve el producto.`],
    gol: r`$$\varphi(x,y)=x^*(x)+y^*(y)$$`,
    ojo: r`Con la norma del máximo en $X\times Y$, la dual es la de la suma, y al revés.`,
    h: ['holder', 'receta'] },

  'ej:ej-3.2.1': {
    tener: [r`$F=\Adh\{x-Sx\}$ y $e=(1,1,\dots)$.`, r`La suma telescópica para $\dist(e,F)\ge1$.`],
    jugada: [r`Cor 3.4 normalizado: $L$ con $\nmd L=1$, $L|_F=0$, $L(e)=1$.`, r`Se leen las propiedades: invariancia por el shift, positividad, $L=\lim$ en $c$.`],
    gol: r`$$\sum_{k<n}(1-x_k+x_{k+1})=n-x_0+x_n\ge n-2\nm x_\infty$$`,
    ojo: r`$L$ no es de la forma $L_y$ con $y\in\ell^1$: así $\ell^1$ no es reflexivo.`,
    h: ['anula', 'holder'] },
  'sim:sim-5-p2': {
    tener: [r`$p(x)=\limsup_nx_n$ es sublineal.`, r`$\ell_0=\lim$ en $c$ cumple $\ell_0\le p$.`],
    jugada: [r`Teo 3.2: $L$ lineal con $L\le p$.`, r`$-L(x)=L(-x)\le\limsup(-x_n)=-\liminf x_n$.`, r`$L(e_i)=0$ para todo $i$ pero $L(e)=1$.`],
    gol: r`$$\liminf_nx_n\le L(x)\le\limsup_nx_n$$`,
    ojo: r`La continuidad sale de $L\le p\le\nm\cdot_\infty$; y $L(e)=1$ da $\nmd L=1$.`,
    h: ['hb'] },
  'ej:a9-1': {
    tener: [r`$\{x_n^*\}$ denso en $X^*$; $x_n\in B$ con $x_n^*(x_n)\ge\frac12\nmd{x_n^*}$.`],
    jugada: [r`$M=\Adh\spn\{x_n\}$; si $M\ne X$, el Cor 3.4 da $x^*\perp M$ de norma 1.`, r`Un $x_n^*$ a distancia $<\frac13$ de $x^*$ da la contradicción.`],
    gol: r`$$\tfrac12\nmd{x_n^*}\le x_n^*(x_n)=(x_n^*-x^*)(x_n)<\tfrac13$$`,
    ojo: r`El recíproco es falso: $\ell^1$ es separable y $\ell^\infty$ no.`,
    h: ['anula', 'densidad'] },
  'ej:a10-1': {
    tener: [r`$T(x_0)=T(x_0-y)\le\nm{x_0-y}$ si $\nm T\le1$ y $T|_Y=0$.`, r`El $T$ normalizado del Cor 3.4.`],
    jugada: [r`Tomar ínfimo en $y$: $\le$.`, r`El Cor 3.4 da un $T$ que alcanza: $=$ y máximo.`],
    gol: r`$$\dist(x_0,Y)=\max_{T\in\ann Y,\ \nm T\le1}T(x_0)$$`,
    ojo: r`El máximo dual siempre se alcanza; el mínimo primal puede no alcanzarse.`,
    h: ['anula', 'distancia'] },
  'ej:i2-2026-1-ej1': {
    tener: [r`El Cor 3.4 aplicado a $\Adh F$, que es cerrado.`],
    jugada: [r`($\Rightarrow$) continuidad: $f(x)=\lim f(x_n)=0$.`, r`($\Leftarrow$) si $F$ no es denso, hay $x_0\notin\Adh F$ y un $f$ que anula $F$ con $f(x_0)=1$.`],
    gol: r`$$x_0\notin\Adh F\imp\exists f\in X^*:\ f|_F=0,\ f(x_0)=1$$`,
    ojo: r`La completitud de $X$ no se usa.`,
    h: ['anula', 'densidad'] },
  'sim:sim-1-p3': {
    tener: [r`Cor 3.6: el núcleo es cerrado o denso.`, r`H1(b) y $f=\int_0^{1/2}-\int_{1/2}^1$.`],
    jugada: [r`(a) un subespacio que contiene a $\Ker f$ es $\Ker f$ o $X$.`, r`(b) $\ge$ por la cota; $\le$ con $z$ casi normante.`, r`(c) $f$ no alcanza su norma: ningún punto realiza la distancia.`],
    gol: r`$$\dist(x_0,\Ker f)=\frac{|f(x_0)|}{\nmd f}$$`,
    ojo: r`«No alcanza la norma» es lo mismo que «ningún $x_0\notin\Ker f$ tiene proyección» (H1(b)).`,
    h: ['nucleo', 'distancia'] },

  'ej:a10-2': {
    tener: [r`Cor 3.8: punto vs. convexo cerrado.`],
    jugada: [r`($\Leftarrow$) intersección de convexos cerrados.`, r`($\Rightarrow$) para cada $x_0\notin C$, un semiespacio que contiene a $C$ y deja fuera a $x_0$.`],
    gol: r`$$C=\bigcap_{x_0\notin C}\{T_{x_0}\le\alpha_{x_0}\}$$`,
    ojo: r`Es la base de Mazur: los semiespacios cerrados son débil cerrados.`,
    h: ['separa', 'mazur'] },
  'sim:sim-3-p1': {
    tener: [r`$B(0,r)\subseteq C$ da $0\le p(x)\le\nm x/r$ y $p$ sublineal.`, r`$\ell_0(tx_0)=t\,p(x_0)$ en la recta.`],
    jugada: [r`Extender bajo $p$ (Teo 3.2); continuidad por $p\le\nm\cdot/r$.`, r`En $C=\{p<1\}$: $x^*(x)\le p(x)<1\le x^*(x_0)$.`, r`Para $K$ cerrado: una bola alrededor de $x_0$, disjunta de $K$.`],
    gol: r`$$x^*(x)\le p(x)<1\le p(x_0)=x^*(x_0)$$`,
    ojo: r`Trasladar para tener $0\in\Int C$; la estricta usa que $C$ es abierto.`,
    h: ['hb', 'separa'] },
  'sim:sim-3-p2': {
    tener: [r`$K=\{\sum_j\lambda_ja_j:\lambda\ge0\}$ cono convexo (cerrado).`, r`Cor 3.8.`],
    jugada: [r`Si $b\notin K$: $x^*(b)<\alpha\le x^*(k)$.`, r`Cono: $\alpha\le0$ (con $k=0$) y $x^*\ge0$ en $K$ (escalando).`, r`$y=x^*$ resuelve (II); no pueden valer las dos.`],
    gol: r`$$\langle a_j,y\rangle\ge0\ \ \forall j,\qquad\langle b,y\rangle<0$$`,
    ojo: r`Que $K$ sea cerrado es hipótesis (en dimensión finita, los conos finitamente generados lo son).`,
    h: ['separa'] },

  'ej:ej-3.3.5': {
    tener: [r`$x_n=\sum_{i\le n}e_i\in B_{\cz}$.`, r`$\langle x_n,y\rangle\to\langle\uno,y\rangle$ para $y\in\ell^1$.`],
    jugada: [r`$C=\cz\cap B_{\ell^\infty}$ es cerrado (fuerte).`, r`$x_n\wsto\uno\notin C$: no es débil* cerrado.`],
    gol: r`$$x_n=\sum_{i\le n}e_i\ \wsto\ \uno=(1,1,\dots)\notin\cz$$`,
    ojo: r`Mazur vale para la débil, no para la débil*.`,
    h: ['concretos', 'debil', 'mazur'] },
  'ej:ej-3.3.10': {
    tener: [r`$(\ell^1)^*=\ell^\infty$.`, r`La joroba deslizante.`],
    jugada: [r`Si $x^{(n)}\wto0$ y $\nm{x^{(n)}}_1\ge\eps$: coordenadas $\to0$.`, r`Bloques disjuntos donde cada $x^{(n_k)}$ tiene casi toda su masa; $y$ con los signos.`],
    gol: r`$$\langle y,x^{(n_k)}\rangle\ge\tfrac\eps2\not\to0$$`,
    ojo: r`La topología débil de $\ell^1$ no es la de norma (dimensión infinita): solo las sucesiones coinciden.`,
    h: ['concretos', 'holder'] },
  'sim:sim-2-p2': {
    tener: [r`$(\ell^p)^*=\ell^q$; $\delta_t\in C[0,1]^*$.`],
    jugada: [r`$\langle y,e_n\rangle=y_n\to0$ si $q<\infty$; en $\ell^1$, $y=\uno$ da $1$.`, r`$t^n$: el límite débil sería el puntual, $\uno_{\{1\}}$, que no es continuo.`, r`En un reflexivo toda acotada tiene subsucesión débil: $\ell^1$ y $C[0,1]$ no lo son.`],
    gol: r`$$\delta_t(t^n)\to\uno_{\{1\}}(t)\notin C[0,1]$$`,
    ojo: r`Probar «no converge» contra subsucesiones, no solo contra la sucesión.`,
    h: ['concretos', 'debil', 'kakutani'] },
  'sim:sim-2-p3': {
    tener: [r`Prop 3.3: los abiertos débiles contienen rectas.`, r`Mazur: combinaciones convexas.`],
    jugada: [r`Un abierto débil básico contiene $x_0+\R z$ con $z\in\bigcap\Ker x_i^*$.`, r`La adherencia débil de la esfera es la bola.`, r`Promedios de $e_n$ en $\ell^2$.`],
    gol: r`$$\Big\|\frac1N\sum_{k=n}^{n+N-1}e_k\Big\|_2=\frac1{\sqrt N}\to0$$`,
    ojo: r`La esfera no es débil cerrada; la bola sí (convexa y cerrada).`,
    h: ['mazur', 'concretos', 'debil'] },
  'sim:sim-6-p2': {
    tener: [r`Que las coordenadas tiendan a 0.`, r`Bloques $[N_k,N_{k+1})$ elegidos por inducción.`],
    jugada: [r`Suponer $\nm{x^{(n)}}_1\ge\eps$ y $x^{(n)}\wto0$.`, r`Joroba deslizante: $y=\sum_k\sgn(x^{(n_k)})\uno_{[N_k,N_{k+1})}$.`],
    gol: r`$$y=\sum_k\sgn\big(x^{(n_k)}\big)\,\uno_{[N_k,N_{k+1})}\in\ell^\infty$$`,
    ojo: r`Los bloques se eligen para que cada $x^{(n_k)}$ tenga casi toda su masa en el suyo.`,
    h: ['concretos', 'holder'] },
  'sim:sim-5-p3': {
    tener: [r`$y^*\circ T\in X^*$ si $T$ es continuo.`, r`El teorema del grafo cerrado (I2).`],
    jugada: [r`(a) $y^*(Tx_n)=(y^*\circ T)(x_n)\to y^*(Tx)$.`, r`(b) el grafo es cerrado probando contra cada $y^*$.`, r`(c) las dos direcciones.`],
    gol: r`$$y^*(Tx_n)=(y^*\circ T)(x_n)\to(y^*\circ T)(x)=y^*(Tx)$$`,
    ojo: r`Para «débil–débil continuo» basta probar contra cada $y^*\in Y^*$.`,
    h: ['debil', 'nucleo'] },

  'sim:sim-2-p1': {
    tener: [r`El PCU en $X^*$ (siempre Banach) y en $X$ (si es Banach).`, r`El contraejemplo en $\coo$: $x_n^*=n\,e_n^*$.`],
    jugada: [r`(a) $J(x_n)$ puntualmente acotadas en $X^*$: PCU; s.c.i. con un normante.`, r`(b) PCU en $X$ y $x_n^*(x_n)-x^*(x)$ en dos partes.`, r`(c) $\nmd{x_n^*}=n$ y $x_n=e_n/n$.`],
    gol: r`$$\sup_n\nm{x_n}=\sup_n\nmdd{J(x_n)}<\infty$$`,
    ojo: r`La Prop 3.6 no necesita $X$ Banach; la 3.7 sí, y (c) lo muestra.`,
    h: ['pcu'] },
  'ej:a8-2': {
    tener: [r`$X^*=\LC(\coo,\R)$ es Banach aunque $\coo$ no lo sea.`, r`$J$ es isometría.`],
    jugada: [r`$\delta_{x^{(k)}}(T)=Tx^{(k)}$ converge para cada $T$.`, r`PCU en $X^*$ y $\nmdd{\delta_{x^{(k)}}}=\nm{x^{(k)}}_2$.`],
    gol: r`$$\sup_k\nmdd{\delta_{x^{(k)}}}=\sup_k\nm{x^{(k)}}_2<\infty$$`,
    ojo: r`El PCU se aplica en $X^*$, no en $\coo$ (donde falla: Ayudantía 8 P1).`,
    h: ['pcu'] },
  'sim:sim-4-p2': {
    tener: [r`A9.1: $X^*$ separable $\imp X$ separable.`, r`Prop 3.8 y Alaoglu; Cor 3.12.`],
    jugada: [r`$X$ reflexivo y separable $\imp X^{**}$ separable $\imp X^*$ separable.`, r`$Y=\Adh\spn\{x_n\}$ es separable y reflexivo.`, r`En $Y^{**}$ (metrizable en la bola) se extrae una subsucesión.`],
    gol: r`$$x_{n_k}\wto x\ \ \text{en}\ Y,\ \text{luego en}\ X$$`,
    ojo: r`Trabajar en $Y$: es donde hay separabilidad.`,
    h: ['alaoglu', 'kakutani'] },
  'ej:ej-3.4.1': {
    tener: [r`Alaoglu; s.c.i. débil*.`, r`El contraejemplo en $\cz^*\iso\ell^1$.`],
    jugada: [r`$f(y)=\nm y_1+2|1-\sum_n(1-\frac1n)y_n|$: $\inf f=1$ sin alcanzarse.`, r`Versión correcta: subnivel débil* compacto y s.c.i. débil*.`],
    gol: r`$$\inf f=1,\quad f(y)>1\ \ \forall y$$`,
    ojo: r`La continuidad fuerte no basta en un dual: hace falta s.c.i. débil*.`,
    h: ['alaoglu'] },
  'sim:sim-6-p3': {
    tener: [r`Alaoglu y el Cor 3.10.`, r`H1(a): la distancia como máximo dual.`],
    jugada: [r`Subnivel acotado y débil* cerrado: débil* compacto.`, r`s.c.i. débil*: el mínimo existe (PIF).`, r`La distancia dual es un máximo.`],
    gol: r`$$\{f\le\lambda\}\ \text{débil* compacto}\ \Rightarrow\ \min f\ \text{se alcanza}$$`,
    ojo: r`Es el Ej 3.4.1 corregido.`,
    h: ['alaoglu', 'distancia'] },

  'ej:e11': {
    tener: [r`Cor 3.12; una copia isométrica y cerrada de $\cz$ en $C[0,1]$.`],
    jugada: [r`Subespacio cerrado de un reflexivo es reflexivo.`, r`$\cz$ no lo es: $C[0,1]$ tampoco.`],
    gol: r`$$\cz\hookrightarrow C[0,1]\ \text{cerrado y no reflexivo}\imp C[0,1]\ \text{no reflexivo}$$`,
    ojo: r`La inmersión debe ser isométrica (o un isomorfismo) y con imagen cerrada.`,
    h: ['kakutani'] },
  'ej:e12': {
    tener: [r`La ley del paralelogramo.`, r`Milman–Pettis.`],
    jugada: [r`Para $\nm x,\nm y\le1$ y $\nm{x-y}>\eps$: $\nm{\frac{x+y}2}^2\le1-\frac{\eps^2}4$.`, r`$\delta(\eps)=1-\sqrt{1-\eps^2/4}$.`],
    gol: r`$$\Big\|\frac{x+y}2\Big\|\le\sqrt{1-\frac{\eps^2}4}=1-\delta(\eps)$$`,
    ojo: r`$\ell^1$, $\ell^\infty$, $c_0$, $C[0,1]$ no son uniformemente convexos: tienen caras planas.`,
    h: ['uconv'] },
  'ej:ej-3.4.2': {
    tener: [r`Kakutani; Mazur (s.c.i. débil de las convexas continuas).`],
    jugada: [r`El subnivel no vacío y acotado es débil compacto.`, r`$f$ es s.c.i. débil: alcanza su mínimo (PIF o subsucesión).`],
    gol: r`$$f(\bar x)\le\liminf_kf(x_{n_k})=\inf f$$`,
    ojo: r`En $C[0,1]$ la mejor aproximación puede no existir.`,
    h: ['kakutani', 'mazur'] },
  'sim:sim-3-p3': {
    tener: [r`Mazur (subniveles débil cerrados) y Kakutani.`],
    jugada: [r`(a) s.c.i. débil.`, r`(b) subnivel acotado: débil compacto, mínimo.`, r`(c) $f(x)=\nm{x_0-x}$ en $C$; contraejemplo en $C[0,1]$.`],
    gol: r`$$\nm{x_0-\bar x}=\dist(x_0,C)$$`,
    ojo: r`Falla en $C[0,1]$: el ejemplo de H1(b).`,
    h: ['kakutani', 'mazur', 'distancia'] },
  'sim:sim-4-p1': {
    tener: [r`Prop 3.10 y Cor 3.12.`, r`El Cor 3.4 en $X^{**}$.`],
    jugada: [r`($\Rightarrow$) $J_{X^*}$ es sobre usando $J_X$.`, r`($\Leftarrow$) si $J_X(X)\ne X^{**}$, un $\phi\in X^{***}$ lo anula y viene de un $x^*$.`, r`$\cz$ no reflexivo $\imp\ell^1=\cz^*$ no $\imp\ell^\infty=(\ell^1)^*$ no.`],
    gol: r`$$J_X(X)\ne X^{**}\imp\exists\,\phi\ne0:\ \phi|_{J_X(X)}=0$$`,
    ojo: r`$J_X(X)$ es cerrado porque $X$ es Banach y $J$ isometría.`,
    h: ['kakutani', 'anula'] },
  'sim:sim-4-p3': {
    tener: [r`La Prop 3.9; $e_1+e_n\wto e_1$ en $\cz$.`],
    jugada: [r`Normalizar y usar $\nm{\frac{x_n+x}2}\to1$ (s.c.i.).`, r`La convexidad uniforme da $\nm{x_n-x}\to0$.`, r`En $\cz$: todas de norma 1, sin convergencia fuerte.`],
    gol: r`$$\Big\|\frac{x_n+x}2\Big\|\to1\imp\nm{x_n-x}\to0$$`,
    ojo: r`Sin convexidad uniforme falla: $e_1+e_n$ en $\cz$.`,
    h: ['uconv', 'concretos'] },
  'sim:sim-6-p1': {
    tener: [r`Helly: separar en $\R^d$.`, r`Alaoglu.`],
    jugada: [r`(a) Helly, por contradicción con Hahn–Banach en $\R^d$.`, r`(b) $\alpha_i=x^{**}(x_i^*)$: Goldstine.`, r`(c) $J(B)$ compacto, luego cerrado, y denso: $=\Bss$.`],
    gol: r`$$\sum_iz_i\alpha_i\le\Big\|\sum_iz_ix_i^*\Big\|_*,\qquad\alpha_i=x^{**}(x_i^*)$$`,
    ojo: r`En Goldstine, $\alpha_i=x^{**}(x_i^*)$, no $x^{**}(x_i)$ (errata del apunte).`,
    h: ['kakutani', 'separa', 'alaoglu'] }
};

/* Primos: la misma jugada en dos problemas (aquí no hay gemelos). */
export const PARENTESCOS = [
  { tipo: 'primos', items: ['ej:ej-3.1.4', 'sim:sim-1-p2'], md: r`Funcionales integrales en $C[0,1]$: un núcleo que oscila y uno que se concentra.` },
  { tipo: 'primos', items: ['ej:i1-2026-1-ej3', 'sim:sim-1-p1'], md: r`El [[teo-3.13|Teo 3.13]] dos veces: $\cz^*\iso\ell^1$.` },
  { tipo: 'primos', items: ['ej:ej-3.2.1', 'sim:sim-5-p2'], md: r`Límites de Banach: anulando $\Adh\{x-Sx\}$ o extendiendo bajo el $\limsup$.` },
  { tipo: 'primos', items: ['ej:a10-1', 'sim:sim-1-p3'], md: r`Distancias por dualidad (H1): a un subespacio y a un hiperplano.` },
  { tipo: 'primos', items: ['ej:ej-3.3.10', 'sim:sim-6-p2'], md: r`Schur, con la joroba deslizante.` },
  { tipo: 'primos', items: ['sim:sim-2-p1', 'ej:a8-2'], md: r`La Prop 3.6: el PCU va donde está la completitud.` },
  { tipo: 'primos', items: ['ej:ej-3.4.1', 'sim:sim-6-p3'], md: r`Mínimo en un dual: falso con continuidad fuerte, cierto con s.c.i. débil*.` },
  { tipo: 'primos', items: ['ej:ej-3.4.2', 'sim:sim-3-p3'], md: r`Mínimo en un reflexivo y la mejor aproximación.` },
  { tipo: 'primos', items: ['ej:e12', 'sim:sim-4-p3'], md: r`Convexidad uniforme: el paralelogramo y la Prop 3.9.` },
  { tipo: 'primos', items: ['ej:e11', 'sim:sim-4-p1'], md: r`«No es reflexivo» por herencia: subespacios cerrados y duales.` }
];

export function grupo(id) {
  return GRUPOS.find(g => g.id === id) || null;
}

/** El grupo en el que está un problema ('ej:a9-1', 'sim:sim-1-p2'), o null. */
export function grupoDe(ref) {
  return GRUPOS.find(g => g.items.indexOf(ref) !== -1) || null;
}

export function herramienta(id) {
  return HERRAMIENTAS.find(h => h.id === id) || null;
}
