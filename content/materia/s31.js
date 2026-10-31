/* ============================================================
   content/materia/s31.js — §3.1 · El espacio dual de un espacio normado

   Del apunte mejorado (interr_3/apunte/a31.tex), en el orden del
   apunte. Los resultados con número traen SOLO su id: el enunciado vive en
   content/enunciados.js y se junta en content/index.js. Las demostraciones
   son pasos { md, por }: `por` es la justificación que va a la derecha,
   entre corchetes, como en los formularios.
   ============================================================ */

const r = String.raw;

export default {
  id: 's31',
  num: '3.1',
  romano: 'I',
  vineta: 'dual',
  paginas: 'pp. 13–14',
  titulo: 'El espacio dual de un espacio normado',
  corto: 'El dual y el bidual',
  bajada: r`El dual es Banach; el bidual y la inyección canónica; cómo se calcula una norma dual.`,
  partes: [
    {
      id: '3-1',
      num: '3.1',
      titulo: 'El espacio dual de un espacio normado',
      resumen: r`El dual es Banach; el bidual y la inyección canónica; cómo se calcula una norma dual.`,
      bloques: [
        {
          t: 'p',
          md: r`El dual topológico $X^*$ reúne los funcionales lineales *continuos*. Por el Teorema 2.1, $x^*$ lineal es continuo sii es acotado, sii $\nmd{x^*}<\infty$, y $\nmd{x^*}$ es la *menor* constante $\kappa$ con $|x^*(x)|\le\kappa\nm x$ para todo $x$.`
        },
        { t: 'def', id: 'def-dual' },
        { t: 'fig', fig: 'bolas-duales', id: 'fig-bolas', corto: 'Bolas duales',
          titulo: r`La norma dual en el plano: $B_p$, $B_q$ y el punto normante`,
          uso: r`Arrastra la flecha $c$ y mueve $p$; **Reproducir** recorre $p$ de $1$ a $\infty$.`,
          md: r`En $(\R^2,\nm\cdot_p)$ el dual es $(\R^2,\nm\cdot_q)$ con $\frac1p+\frac1q=1$ ([[teo-3.11|Teo 3.11]]): la norma dual de $c$ es el máximo de $\langle c,x\rangle$ sobre la bola $B_p$ —la **cota** y el **extremal** de la receta, en un dibujo—. La recta $\{\langle c,x\rangle=\nm c_q\}$ toca la bola en el punto normante del [[cor-3.2|Cor 3.2]](a); con $p=1$ o $p=\infty$ hay posiciones de $c$ en que la toca en una cara entera: el funcional normante no es único.` },
        {
          t: 'thm',
          id: 'teo-3.1',
          idea: r`$X^*=\LC(X,\R)$ y el Teorema 2.2 dice que $\LC(X,Y)$ es Banach si $Y$ lo es; aquí $Y=\R$.`,
          demo: [
            {
              md: r`Si $(x_n^*)$ es de Cauchy en $X^*$, para cada $x$ la sucesión $(x_n^*(x))$ es de Cauchy en $\R$, pues $|x_n^*(x)-x_m^*(x)|\le\nmd{x_n^*-x_m^*}\nm x$.`,
              por: r`definición de $\nmd\cdot$`
            },
            {
              md: r`Se define $x^*(x)=\lim_nx_n^*(x)$. Es lineal (límite de lineales) y acotado: $|x^*(x)|\le(\sup_n\nmd{x_n^*})\nm x$, porque las sucesiones de Cauchy son acotadas.`,
              por: r`$\R$ completo`
            },
            {
              md: r`Dado $\eps>0$ hay $n_0$ tal que $|x_n^*(x)-x_m^*(x)|\le\eps\nm x$ para $n,m\ge n_0$. Haciendo $m\to\infty$ queda $|x_n^*(x)-x^*(x)|\le\eps\nm x$, es decir $\nmd{x_n^*-x^*}\le\eps$.`,
              por: 'límite en la desigualdad'
            }
          ],
          obs: [
            r`No hace falta que $X$ sea completo: $X^*$ siempre es Banach. Por ejemplo $\coo^*$ (con $\nm\cdot_2$) es $\ell^2$, porque $\coo$ es denso en $\ell^2$ y cada funcional se extiende con la misma norma (§2.1 Ej. 16).`
          ],
          conway: [
            r`III.5.4. Conway prueba la completitud viendo $X^*$ como subespacio cerrado de $C(\text{ball}\,X)$.`
          ]
        },
        { t: 'h', txt: 'El bidual y la inyección canónica' },
        {
          t: 'p',
          md: r`Como $X^*$ es normado, tiene su propio dual $X^{**}$, que es Banach. Para $x\in X$, la evaluación $\delta_x(x^*)=x^*(x)$ es lineal en $x^*$ y cumple $|\delta_x(x^*)|\le\nmd{x^*}\nm x$, así que $\delta_x\in X^{**}$ con $\nmdd{\delta_x}\le\nm x$. La aplicación $J(x)=\delta_x$ es lineal:

$$\delta_{\alpha x+\beta y}(x^*)=x^*(\alpha x+\beta y)=\alpha\delta_x(x^*)+\beta\delta_y(x^*).$$

En la §3.2 se verá que $J$ es una isometría (Cor. 3.3), de modo que $X$ «vive» dentro de $X^{**}$ como el subespacio $J(X)$.`
        },
        {
          t: 'p',
          md: r`- **Reflexivo**: $J(X)=X^{**}$. Como $X^{**}$ es Banach y $J$ es isometría, todo reflexivo es Banach. Al revés no: $\cz$, $\ell^1$, $\ell^\infty$ y $C[0,1]$ son Banach y no son reflexivos (H8, §3.4).
- **Cuidado**: reflexivo exige que la $J$ *canónica* sea sobreyectiva. Hay espacios (el de James) isométricos a su bidual mediante otra aplicación que no son reflexivos.
- Si $X\iso Y$ y $X$ es reflexivo, $Y$ también: si $\Psi:X\to Y$ es isomorfismo isométrico, $\Psi^{**}$ conjuga las inyecciones canónicas ($J_Y\Psi=\Psi^{**}J_X$, con $\Psi^{**}(x^{**})=x^{**}\circ\Psi^*$ y $\Psi^*(y^*)=y^*\circ\Psi$).`
        },
        { t: 'h', txt: 'Cómo se calcula una norma dual' },
        { t: 'p', md: 'La receta es la misma del Teorema 2.1, en dos mitades.' },
        {
          t: 'p',
          md: r`1. **Cota** ($\le$): acotar $|x^*(x)|\le\kappa\nm x$ para todo $x$ con una desigualdad (triangular, Hölder, $|\int f\rho|\le\nm f_\infty\int|\rho|$).
2. **Extremal** ($\ge$): exhibir $x$ (o una sucesión $x_k$) con $\nm{x_k}\le1$ y $x^*(x_k)\to\kappa$. El candidato natural es «el signo» del núcleo; si no es admisible (no continuo, no está en $\cz$), se *aproxima*.`
        },
        {
          t: 'tabla',
          cols: ['Funcional', 'Norma dual', 'Extremal'],
          filas: [
            [r`$\delta_t(x)=x(t)$ en $(C[a,b],\nm\cdot_\infty)$`, r`$1$`, r`$x\equiv1$`],
            [
              r`$\ell_\rho(x)=\int_0^1x\rho$ en $(C[0,1],\nm\cdot_\infty)$, $\rho\in L^1$`,
              r`$\nm\rho_{L^1}$`,
              r`$x_\eps=\rho_c/(|\rho_c|+\eps)$, con $\rho_c$ continua cerca de $\rho$ (Ej. 3.1.3)`
            ],
            [
              r`$\sum_iy_ix_i$ en $\ell^p$, $1<p<\infty$`,
              r`$\nm y_q$`,
              r`$x_i=\sgn(y_i)|y_i|^{q-1}$, normalizado`
            ],
            [r`$\sum_iy_ix_i$ en $\cz$`, r`$\nm y_1$`, r`$\sum_{i\le n}\sgn(y_i)e_i$`],
            [r`$\sum_iy_ix_i$ en $\ell^1$`, r`$\nm y_\infty$`, r`$\pm e_i$ con $|y_i|$ casi máximo`],
            [
              r`$\sum_{k=1}^na_kx(t_k)$ en $C[0,1]$ ($t_k$ distintos)`,
              r`$\sum_k|a_k|$`,
              r`poligonal que vale $\sgn(a_k)$ en $t_k$`
            ],
            [
              r`$x\mapsto x(t)$ en $(C[0,1],\nm\cdot_{L^1})$`,
              r`$+\infty$ (discontinuo)`,
              r`picos de altura $1$ y área $\to0$ (Ej. 3.1.2)`
            ]
          ]
        },
        { t: 'h', txt: 'Ejercicios de la §3.1' },
        { t: 'ejercicio', ej: 'ej-3.1.1' },
        { t: 'ejercicio', ej: 'ej-3.1.2' },
        { t: 'ejercicio', ej: 'ej-3.1.3' },
        { t: 'ejercicio', ej: 'ej-3.1.4' },
        { t: 'fig', fig: 'nucleos', id: 'fig-nucleos', corto: 'Núcleos',
          titulo: r`Funcionales integrales en $C[0,1]$: oscilar y concentrarse`,
          uso: r`**Reproducir** sube $n$; cambia el núcleo y la función $x$.`,
          md: r`Con $\rho_n=\sin(n\pi t)$ (el [[ej:ej-3.1.4|Ej 3.1.4]]) el producto $\rho_nx$ se cancela cada vez mejor y $x_n^*(x)\to0$, pero la norma es siempre $\int|\rho_n|=2/\pi$: $x_n^*\wsto0$ sin converger en norma. Con $\rho_n=nt^{n-1}$ (el [[sim:sim-1-p2|Simulacro 1 · P2]]) la masa se va a $t=1$ y $\psi_n(x)\to x(1)$: $\psi_n\wsto\delta_1$; el testigo (la carpa) muestra que aun así $\nmd{\psi_n-\delta_1}=2$.` }
      ]
    }
  ]
};
