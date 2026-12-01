# Portafolio de Alejandro Torres

Base estática de Astro. La dirección de arte, el sistema de diseño, la interfaz y los contenidos quedan pendientes de definición por el autor. La portada está vacía intencionalmente y lleva `noindex` hasta su lanzamiento.

## Desarrollo

Requiere Node.js 24 y npm. Con nvm: `nvm use`.

```sh
npm ci
npm run dev
```

Servidor: http://127.0.0.1:4321 (Astro indicará otro puerto si está ocupado).
`npm run check` valida tipos y componentes. `npm run build` ejecuta esa validación y genera `dist/`. `npm run preview` sirve la compilación local.

## Arquitectura

- `src/pages/`: rutas; portada vacía.
- `src/layouts/`: estructura documental reutilizable, sin estilos.
- `src/components/seo/`: metadatos y canonical.
- `src/components/ui/`: reservado para el futuro sistema de diseño.
- `src/config/`: configuración compartida.
- `src/content.config.ts`: esquema validado de Content Collections.
- `src/content/case-studies/`: casos reales en Markdown; colección inicialmente vacía.
- `src/lib/`: consultas tipadas y utilidades.
- `src/assets/`: imágenes que Astro puede optimizar.
- `src/styles/`: reservado; no contiene tokens ni decisiones visuales.
- `public/`: archivos estáticos copiados sin transformación.

Se puede importar desde `src/` con el alias `@/`. No se añadieron frameworks de UI ni bibliotecas de estilos.

## Casos de estudio

Cada archivo `.md` en `src/content/case-studies/` necesita frontmatter con `title` y `description`. Opcionales: `client`, `year` (entero), `disciplines` (lista), `role`, `cover` (`src` relativo a una imagen y `alt`), `order` (entero, por defecto 0) y `draft` (por defecto true). El cuerpo admite Markdown nativo. El nombre de archivo determina su identificador; los archivos que empiezan con `_` se excluyen.

`getPublishedCaseStudies()` devuelve solo entradas con `draft: false`, ordenadas por `order` e identificador. La colección no crea rutas por sí sola. Las páginas de los casos se implementarán al definir la interfaz, usando esta consulta y `render()` de `astro:content`. No hay contenido ni rutas de casos ficticios. Al estar vacía, Astro puede emitir un aviso de que el glob no encontró archivos; es esperado.

## GitHub Pages y dominio

La salida es estática y no requiere adaptador SSR. El workflow compila con `npm ci` y `npm run build`, y despliega `dist/` cuando se hace push a `master` o se ejecuta manualmente.

Para publicar cuando corresponda:

1. Cuando la nueva versión esté lista, integrar la rama `astro-portfolio` en `master` mediante un pull request en https://github.com/alejotorresc/alejotorresc.github.io.
2. En Settings → Pages, elegir GitHub Actions como origen.
3. Configurar `alejandro-torres.com` como dominio personalizado en Pages y los registros DNS en el proveedor siguiendo la documentación de GitHub. Activar Enforce HTTPS cuando el certificado esté disponible.
4. Retirar `noindex` de la portada al tener contenido real listo para publicar.

`site` apunta a `https://alejandro-torres.com`; no se configura un `base` de repositorio porque el dominio sirve desde la raíz. `public/CNAME` conserva el dominio y `.nojekyll` acompaña la salida estática. Si se cambia a una URL de proyecto `usuario.github.io/repositorio`, habrá que ajustar `site`, `base` y los enlaces, y retirar CNAME.

La configuración local no modifica DNS, no crea un repositorio remoto y no publica el sitio.

Referencias: https://docs.astro.build/en/guides/deploy/github/ y https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Trabajo en la nueva versión

La rama `astro-portfolio` parte del historial de `master` y prepara el reemplazo por Astro. La web anterior y sus recursos siguen disponibles en `master` y en el historial Git. El workflow solo permite desplegar desde `master`, incluso al ejecutarlo manualmente. Trabajar en esta rama no publica la portada vacía.
