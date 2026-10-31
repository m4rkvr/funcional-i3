/* ============================================================
   content/erratas.js — fe de erratas del §3 del apunte

   De interr_3/apunte/a36_erratas.tex y de los «Ojo» de los enunciados
   (contenido_I3.tex). Cuatro enunciados que hay que corregir —con su
   contraejemplo: citarlos tal cual en una prueba sería citar algo falso—
   y cinco erratas tipográficas. Formato de fe de erratas de libro: dónde,
   «dice», «debe decir».
   ============================================================ */

const r = String.raw;

export const ERRATAS = [
  { id: 'e1', donde: 'Ej 3.4.1', ver: 'ej:ej-3.4.1', titulo: r`Mínimo de una convexa en un dual: falso tal como está`,
    dice: r`En un dual $X^*$, una $f$ convexa y **fuertemente** continua, con algún subnivel $\{f\le\lambda\}$ no vacío y acotado, alcanza su mínimo.`,
    debe: r`Hay que pedir que $f$ sea **s.c.i. débil*** (entonces los subniveles acotados son débil* compactos por Alaoglu y se aplica la propiedad de intersección finita), o que el espacio sea reflexivo, que es el [[ej:ej-3.4.2|Ej 3.4.2]].`,
    contra: r`En $X^*=\cz^*\iso\ell^1$, $f(y)=\nm y_1+2\,|1-\sum_n(1-\frac1n)y_n|$ es convexa y fuertemente continua, $\{f\le2\}$ es no vacío y acotado, $\inf f=1$ y **no se alcanza**.` },
  { id: 'e2', donde: 'Cor 3.7', ver: 'cor-3.7', titulo: r`La desigualdad estricta, solo en el interior`,
    dice: r`$x^*(x_1)<\alpha\le x^*(x_2)$ para todo $x_1\in C_1$ y $x_2\in C_2$.`,
    debe: r`$x^*(x_1)\le\alpha\le x^*(x_2)$ para todos, con desigualdad **estricta solo en** $\Int C_1$ (en todo $C_1$ si $C_1$ es abierto). La demostración del apunte solo da $x^*(x_1)\le x^*(x_2)$.`,
    contra: r`$C_1=\{(a,b):a\le0\}$ y $C_2=\{(a,b):a>0\}$ en $\R^2$: el único separador es $x^*(a,b)=a$ con $\alpha=0$, y vale $x^*(x_1)=0=\alpha$ en el borde de $C_1$.` },
  { id: 'e3', donde: 'Cor 3.9', ver: 'cor-3.9', titulo: r`Separación estricta: faltan los «cerrados»`,
    dice: r`$C_1,C_2$ convexos disjuntos, uno de ellos compacto, se separan estrictamente.`,
    debe: r`$C_1,C_2$ convexos **cerrados** disjuntos, uno de ellos compacto. La demostración usa que $C_2-C_1$ es cerrado, y eso necesita la hipótesis.`,
    contra: r`$\{0\}$ (compacto) y la bola abierta $B(x,1)$ con $\nm x=1$: son convexos disjuntos, pero $\dist(0,B(x,1))=0$ y no cabe ninguna banda entre ellos.` },
  { id: 'e4', donde: 'Prop 3.7(b)', ver: 'prop-3.7', titulo: r`El límite de $x_n^*(x_n)$ necesita completitud`,
    dice: r`Si $x_n^*\wsto x^*$ y $x_n\to x$ en norma, entonces $x_n^*(x_n)\to x^*(x)$.`,
    debe: r`Vale si $X$ es **Banach** (o si $(x_n^*)$ es acotada): la prueba usa $\sup_n\nmd{x_n^*}<\infty$, que sale del PCU en $X$.`,
    contra: r`En $\coo\subseteq\ell^2$ (no completo), $x_n^*=n\,e_n^*\wsto0$ con $\nmd{x_n^*}=n$, y $x_n=e_n/n\to0$, pero $x_n^*(x_n)=1$.` }
];

export const TIPOGRAFICAS = [
  { donde: 'Cor 3.1 (demostración)', ver: 'cor-3.1', dice: r`$\ell(x)\le\nm{\ell}_*\nm x$`, debe: r`$\ell(x)\le\nm{\ell_0}_*\nm x$` },
  { donde: 'Cor 3.4 (demostración)', ver: 'cor-3.4', dice: r`«por construcción $\ell(x_0)=1$»`, debe: r`«por construcción $\ell_0(x_0)=1$»` },
  { donde: 'Prop 3.3 (demostración)', ver: 'prop-3.3', dice: r`vecindades básicas con $\le\eps$`, debe: r`las vecindades básicas **abiertas** llevan $<\eps$` },
  { donde: 'Lema 3.3, Goldstine', ver: 'lema-3.3', dice: r`$\alpha_i=x^{**}(x_i)$`, debe: r`$\alpha_i=x^{**}(x_i^*)$` },
  { donde: 'Teo 3.9', ver: 'teo-3.9', dice: r`«Millman–Pettis»; se supone $\nmdd{x^{**}}=1$ sin decirlo; en el ejemplo, $\ell^p([a,b],\R)$`, debe: r`«Milman–Pettis»; decir que se normaliza $\nmdd{x^{**}}=1$; en el ejemplo, $\ell^p(\N)$` }
];

/* Lo que no es errata pero conviene saber al citar (diferencias menores
   del apunte original con el mejorado). */
export const DIFERENCIAS = [
  r`El Ej 3.1.3 del apunte toma $\rho\in L^1([a,b])$ pero actúa sobre $C([0,1])$: se lee con $[a,b]=[0,1]$.`,
  r`La Prop 3.8 pide «$X$ Banach separable»; basta $X$ **separable** (la completitud no se usa).`,
  r`En el apunte mejorado, el Teo 3.8 dice explícitamente «$X$ Banach» y el Cor 3.4 añade $\nmd{x^*}=1/d$ (la versión normalizada de la Ayudantía 10).`,
  r`Los «Ojo» de la Prop 3.2 y la Prop 3.9 no son erratas sino advertencias: (b) de Mazur no vale para cualquier convexo cerrado de $X^*$, y la Prop 3.9 necesita convexidad uniforme.`
];
