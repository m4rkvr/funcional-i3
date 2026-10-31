# Despliegue · funcional-i3

Cómo se publica la página, igual que `integracion-i3`: **GitHub privado +
Cloudflare Pages**. El código vive en `m4rkvr/funcional-i3` (privado); el sitio
publicado queda en **https://funcional-i3.pages.dev**, que es **público**
(cualquiera con el enlace lo ve, aunque el repo sea privado). Por eso
`build.sh` deja fuera `pruebas/`, `herramientas/` y los scripts.

## Qué se publica

HTML + CSS + JS estáticos, sin compilar nada: `bash build.sh` copia a `dist/`
`index.html`, `css/`, `js/`, `content/`, `vendor/` (MathJax y fuentes), `pdf/`
y `_headers`. Unos 5 MB, casi todo MathJax y los PDF. Las rutas son de hash
(`#/materia/3-2`): el servidor solo ve `index.html`, así que no hacen falta
reglas de reescritura.

## 1 · GitHub (ya hecho)

```
gh repo create m4rkvr/funcional-i3 --private --source=. --remote=origin --push
```

## 2 · Cloudflare Pages (una vez, en el navegador)

1. Entrar a <https://dash.cloudflare.com> → **Workers & Pages** (en el menú de
   la izquierda; en paneles nuevos está bajo *Compute (Workers)*).
2. **Create** → pestaña **Pages** (¡no *Workers*!) → **Connect to Git**
   (o *Import an existing Git repository*).
3. **Darle acceso al repo nuevo.** Si GitHub ya está conectado por
   `integracion-i3`, lo normal es que `funcional-i3` **no aparezca** en la
   lista: la app de Cloudflare tiene acceso solo a los repos elegidos. Se
   arregla con el enlace *Configure GitHub app* (o en GitHub: Settings →
   Applications → *Cloudflare Workers and Pages* → Configure → Repository
   access → agregar `m4rkvr/funcional-i3` → Save) y volviendo al panel.
4. Elegir `funcional-i3` → **Begin setup**, y llenar:

   | Campo | Valor |
   |---|---|
   | Project name | `funcional-i3` (da `funcional-i3.pages.dev`) |
   | Production branch | `main` |
   | Framework preset | **None** |
   | Build command | `bash build.sh` |
   | Build output directory | `dist` |
   | Root directory | (vacío) |
   | Variables de entorno | ninguna |

5. **Save and Deploy.** El build tarda alrededor de un minuto; al final el log
   dice `✅ dist/ listo`. La página queda en <https://funcional-i3.pages.dev>.

**Pages, no Workers.** Si el log del build dice `npx wrangler deploy`, o la URL
termina en `.workers.dev`, se creó un *Worker* por error: borrarlo (Settings →
Delete) y repetir desde el paso 2 eligiendo la pestaña **Pages**. El
`wrangler.jsonc` del repo es la red de seguridad: si eso pasa, solo se publica
`dist/`, no la raíz del repo con `.git/`.

## 3 · Actualizar

Cloudflare vuelve a publicar solo con cada `push` a `main`:

```
bash pruebas/probar.sh          # que todo esté en verde
git add -A && git commit -m "…" && git push
```

## 4 · Comprobar lo publicado

Abrir <https://funcional-i3.pages.dev/#/> y un par de rutas (`#/materia/3-2`,
`#/formulario`, `#/simulacros/sim-1`). Para comparar archivo por archivo con
`dist/`:

```
bash build.sh
U=https://funcional-i3.pages.dev
cd dist && find . -type f ! -name _headers | while read f; do
  rel=${f#./}; [ "$rel" = index.html ] && url="$U/" || url="$U/$rel"
  [ "$(curl -s "$url" | sha256sum | cut -c1-16)" = "$(sha256sum < "$f" | cut -c1-16)" ] || echo "distinto: $rel"
done
```

Dos trampas (las mismas de integracion-i3): Cloudflare responde `index.html`
para cualquier ruta que no existe, así que hay que comparar el **contenido** y
no el código 200; y conviene `curl`, porque a veces responde 403 al
User-Agent de Python.
