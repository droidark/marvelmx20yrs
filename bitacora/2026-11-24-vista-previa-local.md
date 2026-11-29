# Vista previa local de Marvel MX

Se implementó la página «Hola, Marvel MX» con Express y Nunjucks. Bootstrap 5.3.9 se fijó como dependencia exacta y se conservó el lockfile. Sass compila los estilos y esbuild empaqueta el plugin Collapse importado desde TypeScript. Express sirve ambos recursos desde `docs/`.

Se verificó `npm run build` con Node.js 24.22.3 y npm 11.19.1. El build comprobó los tipos y generó un CSS y un JS minificados sin mapas de código fuente. La página y ambos recursos respondieron con HTTP 200. En Chrome a 390 px, el menú abrió y cerró y actualizó `aria-expanded`. También se comprobó la recompilación de CSS y JS al editar sus respectivas fuentes.

El README documenta la instalación, el arranque y el build. Los cambios quedaron sin commit para revisión en WebStorm. La publicación en GitHub Pages y la integración del XML de Blogger quedaron para la siguiente tarea.
