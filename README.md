# Portafolio de Alejandro Torres

Réplica independiente de la versión pública de Alejandro_Portfolio, capturada el 13 de diciembre de 2026 (publicada en Webflow el 7 de diciembre). Astro genera cuatro páginas estáticas: `/`, `/proyectos/`, `/about/` y `/style-guide/`.

## Desarrollo

Node.js 24. Ejecutar `npm ci`, `npm run dev`, `npm run build` y `npm run preview`. La compilación valida los componentes y genera `dist/`.

## Edición y recursos

- `src/pages/`: entradas Astro con metadatos y contenido HTML local.
- `src/migration/`: fragmentos de las páginas y manifiesto de procedencia con hashes del original.
- `public/assets/`: CSS, JavaScript nativo y fuentes IBM Plex Sans/Mono. Los archivos compartidos se deduplican por su contenido. Los nombres con hash son identificadores estables, no se recalculan automáticamente al editar.
- Las ilustraciones originales son SVG integrados en CSS/JavaScript; no dependen de un servidor de imágenes.
- Se conservaron los componentes y las utilidades anteriores para futuras modificaciones; no se aplican sobre la réplica para evitar cambios visuales.

No se carga jQuery, el runtime de Webflow, su marca promocional, su CDN ni servicios de Webflow. El sitio no necesita una cuenta Webflow para funcionar. El correo abre la aplicación de correo del visitante; no hay backend de formularios.

Los 12 proyectos conceptuales y las publicaciones de muestra son contenido del original. No se han presentado como trabajos nuevos ni sustituido por proyectos inventados.

## Publicación

El workflow existente `.github/workflows/deploy.yml` compila y publica `dist/` al integrar cambios en `master`. Se conserva `public/CNAME` y la URL canónica `https://alejandro-torres.com`; no se cambió DNS ni la configuración del dominio.

Trabajar en `migrate-webflow-independent` conserva la versión anterior en `master` y en el historial. La integración en `master` activa GitHub Pages. En el repositorio debe estar seleccionado GitHub Actions como origen de Pages.

## Verificación de esta migración

- `npm run build`: cuatro rutas, cero errores y cero advertencias de diagnóstico (un aviso informativo por variable sin usar del código original).
- Navegador: portada, selección de proyecto, caso Forma, visor, cierre, archivo de 12 proyectos, búsqueda Savia, vista de lista, panel de filtros, About y guía de estilo.
- Revisiones visuales a tamaños de escritorio, 768 px y 391 px; no se observó desbordamiento horizontal en las vistas comprobadas.
- Consola sin errores en las páginas inspeccionadas.
- Recursos de ejecución locales. Reglas y controles de movimiento reducido conservados y revisados en el código; no se simuló esa preferencia del sistema en navegador.

La URL de Designer proporcionada exige autenticación. Esta réplica corresponde a la versión publicada accesible y no certifica cambios aún sin publicar en Designer.

## Editorial and language update

English is the default; `/es/` contains the complete Spanish site. EN / ES inside navigation retains the selected language. About follows the supplied CV, with the visual ticker between approach and practice. Public contact information remains limited to the existing portfolio email and LinkedIn.

Maintain source Spanish in `src/migration`, authored translations in `public/assets/translations.js`, and shared motion in `navigation-motion.js` / `site-polish.js`. Both languages are built as static HTML. The project archive remains explicitly conceptual sample work.
