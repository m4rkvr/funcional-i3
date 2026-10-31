/* ============================================================
   content/materia/s35.js — §3.5 · Representación de (algunos) espacios duales

   Del apunte mejorado (interr_3/apunte/a35.tex), en el orden del
   apunte. Los resultados con número traen SOLO su id: el enunciado vive en
   content/enunciados.js y se junta en content/index.js. Las demostraciones
   son pasos { md, por }: `por` es la justificación que va a la derecha,
   entre corchetes, como en los formularios.
   ============================================================ */

const r = String.raw;

export default {
  id: 's35',
  num: '3.5',
  romano: 'V',
  vineta: 'holder',
  paginas: 'pp. 23–25',
  titulo: 'Representación de (algunos) espacios duales',
  corto: 'Representación',
  bajada: r`Mazur–Ulam; los duales de $(\R^d,\nm\cdot_p)$, $\ell^p$, $c_0$ y $\ell^\infty$; Riesz.`,
  partes: [
    {
      id: '3-5',
      num: '3.5',
      titulo: 'Representación de (algunos) espacios duales',
      resumen: r`Mazur–Ulam; los duales de $(\R^d,\nm\cdot_p)$, $\ell^p$, $c_0$ y $\ell^\infty$; Riesz.`,
      bloques: [
        {
          t: 'p',
          md: r`Representar un dual es encontrar un espacio concreto $Z$ y un isomorfismo isométrico $Z\to X^*$, $z\mapsto\ell_z$. La receta tiene siempre los mismos tres pasos:`
        },
        {
          t: 'p',
          md: r`1. **Bien definido y cota**: $\ell_z\in X^*$ con $\nmd{\ell_z}\le\nm z_Z$ (Hölder o una desigualdad elemental).
2. **Isometría**: $\nmd{\ell_z}\ge\nm z_Z$, con el extremal «signo de $z$» (truncado si hace falta que esté en $X$).
3. **Sobreyectividad**: dado $x^*$, se define $z$ con los valores en una base ($z_i=x^*(e_i)$), se prueba $z\in Z$ con el mismo cálculo que en (2), y se concluye $x^*=\ell_z$ por densidad de $\spn\{e_i\}$ en $X$.`
        },
        {
          t: 'nota',
          tono: 'metodo',
          md: r`Decir «$\R^d$ es su propio dual» es impreciso: el dual de $(\R^d,\nm\cdot_p)$ es isométrico a $(\R^d,\nm\cdot_q)$, que es *otra* norma. Lo correcto es siempre $X^*\iso(Z,\nm\cdot_Z)$, con la norma.`
        },
        {
          t: 'thm',
          id: 'teo-3.10',
          idea: r`basta ver que $T$ preserva puntos medios. Para eso se construye una isometría $F$ que fija $a$ y $b$ y se «duplica» su desplazamiento del punto medio $z$ hasta que, por estar acotado, tiene que ser $0$.`,
          demo: [
            {
              md: r`Sean $z=\frac{a+b}2$, $z'=\frac{Ta+Tb}2$, y las reflexiones $R(x)=2z-x$ en $X$ y $R'(y)=2z'-y$ en $Y$ (isometrías biyectivas e involutivas). Sea $F=R\,T^{-1}R'\,T$, isometría biyectiva de $X$. Fija $a$ y $b$: $F(a)=R\big(T^{-1}(R'(Ta))\big)=R(T^{-1}(Tb))=R(b)=a$, y análogamente $F(b)=b$.`,
              por: 'composición'
            },
            {
              md: r`$Tz=z'\sii Fz=z$: $Fz=z\sii T^{-1}R'Tz=R^{-1}z=z\sii R'Tz=Tz\sii Tz=z'$.`,
              por: r`$R'$ fija solo $z'$`
            },
            {
              md: r`Si $H$ es isometría biyectiva que fija $a$ y $b$, también lo es $H^*=R\,H^{-1}R\,H$, y $\nm{H^*z-z}=\nm{z-H^{-1}RHz}=\nm{Hz-RHz}=2\nm{Hz-z}$ (porque $\nm{w-Rw}=2\nm{w-z}$).`,
              por: r`isometría; $Rz=z$`
            },
            {
              md: r`Iterando $F_0=F$, $F_{n+1}=F_n^*$: $\nm{F_nz-z}=2^n\nm{Fz-z}$. Pero $\nm{F_nz-z}\le\nm{F_nz-a}+\nm{a-z}=\nm{F_nz-F_na}+\nm{a-z}=2\nm{z-a}$. Luego $\nm{Fz-z}\le2^{1-n}\nm{z-a}\to0$ y $Fz=z$.`,
              por: 'cota uniforme'
            },
            {
              md: r`Un $T$ continuo que preserva puntos medios cumple $T(\frac{k}{2^n}a+(1-\frac k{2^n})b)=\frac k{2^n}Ta+(1-\frac k{2^n})Tb$ (inducción en $n$) y, por densidad de los diádicos y continuidad, $T(\lambda a+(1-\lambda)b)=\lambda Ta+(1-\lambda)Tb$ para todo $\lambda\in[0,1]$. Así $T$ es afín, y $T-T(0)$ es lineal (afín con $0\mapsto0$, homogénea por la misma fórmula).`,
              por: 'diádicos'
            }
          ],
          obs: [
            r`Por eso en $\iso$ basta pedir isometría biyectiva con $T(0)=0$: la linealidad sale gratis. Sin sobreyectividad falla: $t\mapsto(t,\sin t)$ de $\R$ en $(\R^2,\nm\cdot_\infty)$ es isometría y no es afín.`
          ]
        },
        { t: 'h', txt: r`El dual de $(\R^d,\nm\cdot_p)$ y de $\ell^p$` },
        {
          t: 'thm',
          id: 'teo-3.11',
          origen: 'nuestra',
          demo: [
            {
              md: r`Todo $\ell:\R^d\to\R$ lineal es $\ell(x)=\sum_ic_ix_i=\langle c,x\rangle$ con $c_i=\ell(e_i)$, y es continuo (dimensión finita). Falta ver $\sup_{\nm x_p\le1}\langle c,x\rangle=\nm c_q$.`,
              por: 'base canónica'
            },
            { md: r`Cota: Hölder, $\langle c,x\rangle\le\sum|c_i||x_i|\le\nm c_q\nm x_p$.`, por: 'Hölder' },
            {
              md: r`Extremal ($1<p<\infty$, $c\ne0$): $x_i=\sgn(c_i)|c_i|^{q-1}/\nm c_q^{q-1}$. Como $(q-1)p=q$, $\nm x_p^p=\sum|c_i|^q/\nm c_q^q=1$ y $\langle c,x\rangle=\sum|c_i|^q/\nm c_q^{q-1}=\nm c_q$.`,
              por: 'igualdad en Hölder'
            },
            {
              md: r`$p=1$ ($q=\infty$): $x=\sgn(c_j)e_j$ con $|c_j|=\max_i|c_i|$ da $\nm c_\infty$. $p=\infty$ ($q=1$): $x=(\sgn c_i)_i$ da $\sum|c_i|=\nm c_1$.`,
              por: 'extremales'
            }
          ]
        },
        {
          t: 'thm',
          id: 'teo-3.12',
          demo: [
            {
              md: r`**Cota** ($1<p<\infty$; $p=1$ es igual con $q=\infty$): $\sum_i|y_ix_i|\le\nm y_q\nm x_p$ (Hölder en sumas parciales y límite). Así $L_y$ está bien definido, es lineal y $\nmd{L_y}\le\nm y_q$.`,
              por: 'Hölder'
            },
            {
              md: r`**Isometría**: con $x^{(n)}=\sum_{i\le n}\sgn(y_i)|y_i|^{q-1}e_i$ (finito, en $\ell^p$) se obtiene, como en el Teo 3.11, $\sup_{\nm x_p\le1}L_y(x)\ge(\sum_{i\le n}|y_i|^q)^{1/q}\to\nm y_q$.`,
              por: 'Teo 3.11'
            },
            {
              md: r`**Sobre**: sea $x^*\in(\ell^p)^*$, $y_i=x^*(e_i)$. Para cada $n$, aplicando $x^*$ a los vectores finitos del paso 2, $(\sum_{i\le n}|y_i|^q)^{1/q}=\sup\{\sum_{i\le n}y_ix_i:\nm x_p\le1\}\le\nmd{x^*}$. Luego $y\in\ell^q$ con $\nm y_q\le\nmd{x^*}$.`,
              por: 'mismo cálculo'
            },
            {
              md: r`$\coo$ es denso en $\ell^p$ ($p<\infty$): $x=\lim_n\sum_{i\le n}x_ie_i$. Por continuidad, $x^*(x)=\lim_n\sum_{i\le n}x_iy_i=L_y(x)$, es decir $x^*=L_y$.`,
              por: 'densidad'
            }
          ],
          obs: [
            r`Para $p=\infty$ el paso 4 falla, porque $\coo$ no es denso en $\ell^\infty$ (su adherencia es $\cz$). Eso deja lugar a funcionales como los límites de Banach. Además, $\ell^p$ ($1<p<\infty$) es reflexivo, y conviene verlo con la $J$ *canónica*: si $\Phi_p:\ell^q\to(\ell^p)^*$ y $\Phi_q:\ell^p\to(\ell^q)^*$ son las isometrías $y\mapsto L_y$, para $\xi\in(\ell^p)^{**}$ el funcional $\xi\circ\Phi_p\in(\ell^q)^*$ es $\Phi_q(x)$ para un $x\in\ell^p$, y entonces $\xi(L_y)=\sum_ix_iy_i=L_y(x)=\delta_x(L_y)$, es decir $\xi=J(x)$.`
          ]
        },
        { t: 'ejercicio', ej: 'a9-2' },
        {
          t: 'thm',
          id: 'teo-3.13',
          origen: 'nuestra',
          demo: [
            {
              md: r`Para $y\in\ell^1$: $|L_y(x)|\le\sum|y_i||x_i|\le\nm y_1\nm x_\infty$, así que $\nmd{L_y}\le\nm y_1$.`,
              por: 'cota'
            },
            {
              md: r`Con $x^{(n)}=\sum_{i\le n}\sgn(y_i)e_i\in\cz$ ($\nm{x^{(n)}}_\infty\le1$): $L_y(x^{(n)})=\sum_{i\le n}|y_i|\to\nm y_1$. Así $\nmd{L_y}=\nm y_1$.`,
              por: 'extremal truncado'
            },
            {
              md: r`Dado $x^*\in\cz^*$, sea $y_i=x^*(e_i)$. Entonces $\sum_{i\le n}|y_i|=x^*(x^{(n)})\le\nmd{x^*}$ para todo $n$, de modo que $y\in\ell^1$ y $\nm y_1\le\nmd{x^*}$.`,
              por: 'mismo extremal'
            },
            {
              md: r`Para $x\in\cz$: $\nm{x-\sum_{i\le n}x_ie_i}_\infty=\sup_{i>n}|x_i|\to0$ (porque $x_i\to0$). Por continuidad, $x^*(x)=\lim\sum_{i\le n}x_iy_i=L_y(x)$.`,
              por: r`densidad de $\coo$ en $\cz$`
            }
          ],
          obs: [
            r`Cadena: $\cz^*\iso\ell^1$, $\cz^{**}\iso(\ell^1)^*\iso\ell^\infty$, y $J:\cz\to\cz^{**}$ corresponde a la inclusión $\cz\subseteq\ell^\infty$, que no es sobre. Así $\cz$ no es reflexivo, aunque su dual $\ell^1$ sea separable (es uno de los pocos ejemplos; Conway V.5).`
          ]
        },
        { t: 'fig', fig: 'no-alcanza', id: 'fig-no-alcanza', corto: 'No se alcanza',
          titulo: r`Una norma dual que no se alcanza`,
          uso: r`**Reproducir** mejora el candidato; cambia el espacio.`,
          md: r`En $c_0$, $f(x)=\sum_i2^{-i}x_i$ tiene $\nmd f=\nm y_1=1$ ([[teo-3.13|Teo 3.13]]); los $x^{(N)}=(1,\dots,1,0,\dots)$ dan $1-2^{-N}\to1$, pero el único que daría $1$ es $(1,1,\dots)\in\ell^\infty\setminus c_0$. En $C[0,1]$, $f=\int_0^{1/2}-\int_{1/2}^1$ tiene norma $1$ y solo la alcanzaría el signo, que no es continuo. Un funcional que no alcanza su norma prueba que el espacio no es reflexivo (James, [[h7|H7]]) y, por [[h1b|H1(b)]], que ningún punto fuera de su núcleo tiene un punto más cercano en él.` },
        {
          t: 'thm',
          id: 'teo-3.14',
          origen: 'nuestra',
          demo: [
            {
              md: r`Dado $x^*\in(\ell^\infty)^*$, $\mu(A)=x^*(\uno_A)$ es finitamente aditiva ($\uno_{A\cup B}=\uno_A+\uno_B$ si $A\cap B=\emptyset$). Para una partición finita $\{A_i\}$, $\sum_i|\mu(A_i)|=x^*(\sum_i\pm\uno_{A_i})\le\nmd{x^*}$, porque $\nm{\sum_i\pm\uno_{A_i}}_\infty=1$. Así $\nm\mu_{TV}\le\nmd{x^*}$.`,
              por: 'partición'
            },
            {
              md: r`Recíproco: para $\mu\in\Mc(\N)$ y $s=\sum_ia_i\uno_{A_i}$ simple (partición finita), $\int s\,d\mu=\sum_ia_i\mu(A_i)$ está bien definida y $|\int s\,d\mu|\le\nm s_\infty\nm\mu_{TV}$.`,
              por: r`def. de $\nm\mu_{TV}$`
            },
            {
              md: r`Las funciones simples son densas en $\ell^\infty$ (cada $x$ acotada se aproxima uniformemente redondeando sus valores a una grilla fina), así que $s\mapsto\int s\,d\mu$ se extiende de manera única a $\ell^\infty$ con norma $\le\nm\mu_{TV}$ (§2.1 Ej. 16).`,
              por: 'extensión por densidad'
            },
            {
              md: r`Las dos construcciones son inversas (coinciden en las indicatrices y por densidad) y, juntando 1 y 2, la correspondencia es isométrica.`,
              por: 'unicidad de la extensión'
            }
          ],
          obs: [
            r`Las $\mu$ $\sigma$-aditivas corresponden a $\ell^1$ ($\mu(\{i\})=y_i$). Un límite de Banach da una $\mu$ con $\mu(\{i\})=0$ para todo $i$ y $\mu(\N)=1$: finitamente aditiva y no $\sigma$-aditiva.`
          ]
        },
        {
          t: 'thm',
          id: 'teo-3.15',
          obs: [
            r`Se usan citándolos. Los casos que más aparecen: (1) $C[a,b]^*\iso M[a,b]$ (Riesz–Markov), con $\delta_t\leftrightarrow$ masa de Dirac en $t$, $\ell_\rho\leftrightarrow\rho\,dt$ y $\nmd{\ell_\rho}=\nm\rho_{L^1}$ (coherente con el Ej. 3.1.3). (2) $(L^p)^*\iso L^q$ con la misma receta que $\ell^p$: el extremal es $\sgn(g)|g|^{q-1}$. (3) $(L^1)^*\iso L^\infty$ pero $(L^\infty)^*\supsetneq L^1$ (medidas finitamente aditivas $ba$), igual que con $\ell^\infty$. (4) Bola de $L^q$ ($1<q\le\infty$) $\sigma(L^q,L^p)$-compacta (Alaoglu), base de los métodos variacionales.`
          ]
        },
        { t: 'h', txt: 'Tabla resumen' },
        {
          t: 'tabla',
          cols: [r`$X$`, r`$X^*$`, 'pareo', 'reflexivo', 'separable', 'comentario'],
          filas: [
            [
              r`$(\R^d,\nm\cdot_p)$`,
              r`$(\R^d,\nm\cdot_q)$`,
              r`$\langle c,x\rangle$`,
              'sí',
              'sí',
              'todas las normas equivalentes'
            ],
            [r`$\ell^p$, $1<p<\infty$`, r`$\ell^q$`, r`$\sum y_ix_i$`, 'sí', 'sí', 'unif. convexo'],
            [r`$\ell^1$`, r`$\ell^\infty$`, r`$\sum y_ix_i$`, 'no', 'sí', r`Schur; $(e_n)$ sin subsuc. débil`],
            [r`$\cz$`, r`$\ell^1$`, r`$\sum y_ix_i$`, 'no', 'sí', 'dual separable, no reflexivo'],
            [
              r`$\ell^\infty$`,
              r`$\Mc(\N)\supsetneq\ell^1$`,
              r`$\int x\,d\mu$`,
              'no',
              'no',
              'límites de Banach'
            ],
            [r`$L^p$, $1<p<\infty$`, r`$L^q$`, r`$\int fg$`, 'sí', 'sí', 'unif. convexo'],
            [r`$L^1$`, r`$L^\infty$`, r`$\int fg$`, 'no', 'sí', r`$\int tf$ no alcanza norma`],
            [r`$C[a,b]$`, r`$M[a,b]$`, r`$\int f\,d\mu$`, 'no', 'sí', r`$t^n$; contiene a $\cz$`],
            [r`Hilbert $H$`, r`$H$ (Riesz)`, r`$\langle x,y\rangle$`, 'sí', '—', 'unif. convexo (H9)']
          ]
        }
      ]
    }
  ]
};
