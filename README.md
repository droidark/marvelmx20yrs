# Marvel MX 20 años

Vista previa local de la plantilla de Blogger para Marvel MX 20 años. Incluye el listado de entradas, una entrada individual de muestra y un diseño adaptable inspirado en PlayerX. Express y Nunjucks sirven las páginas. Los estilos se escriben en Sass con Bootstrap 5 y los scripts se compilan desde TypeScript con esbuild.

El encabezado, la barra lateral y el pie de página se comparten entre las dos vistas. El índice muestra una imagen de fondo fija bajo el encabezado y carga las entradas recientes de Blogger. La barra lateral carga los artículos destacados en ambas vistas.

## Instalación

Usa Node.js 24.22.3 y npm 11.19.1. Con NVM puedes seleccionar la versión de Node.js indicada en `.nvmrc`.

```sh
nvm install
nvm use
npm install --global npm@11.19.1
npm ci
```

## Vista previa local

```sh
npm run dev
```

- El índice muestra el listado de entradas. [Abrir índice](http://127.0.0.1:3000/)
- La ruta `/post` muestra la entrada de ejemplo «Starcraft Tournament». [Abrir entrada](http://127.0.0.1:3000/post)

El comando compila los recursos al arrancar. Al guardar cambios en `src/styles/` o `src/scripts/` recompila el CSS o el JavaScript, respectivamente. Nunjucks vuelve a leer las plantillas en cada petición. Reinicia el proceso si cambias el servidor o las constantes que usa para consultar Blogger.

El servidor escucha en `127.0.0.1` y usa el puerto `3000` por defecto. Para usar otro puerto, ejecuta `PORT=3001 npm run dev`.

## Compilación

```sh
npm run build
```

El comando verifica los tipos de TypeScript y genera `docs/marvelmx20yrs.min.css` y `docs/marvelmx20yrs.min.js`, ambos minificados y sin mapas de código fuente. El CSS incluye los estilos de Bootstrap y el JavaScript incluye su módulo Collapse.

## Integración con Blogger

El navegador consulta dos rutas del servidor local. Express se comunica con la API de Blogger v3 y usa la clave en el servidor.

Define `BLOGGER_API_KEY` en tu entorno o en un archivo `.env.local` antes de iniciar la vista previa. Si la variable queda sin definir, el índice y los destacados muestran los ejemplos con los recursos locales disponibles.

| Ruta local | Datos que devuelve |
| --- | --- |
| `GET /api/blogger/posts` | Entradas recientes y el token de la siguiente página cuando Blogger lo entrega. |
| `GET /api/blogger/top-articles` | Artículos destacados en el orden de los IDs configurados. |

El identificador del blog, el límite de entradas, el orden, la opción de solicitar imágenes y los IDs de los destacados se configuran en TypeScript. [Configuración](src/scripts/constants.ts)

El índice renderiza ejemplos al inicio y reutiliza las tarjetas para mostrar las entradas de Blogger. Si falla la consulta, conserva los ejemplos. Los enlaces de las entradas cargadas apuntan a sus páginas en Blogger.

## Estructura

| Directorio | Contenido |
| --- | --- |
| [`preview/`](preview/) | Servidor de Express, compilación de recursos y plantillas Nunjucks. |
| [`src/styles/`](src/styles/) | Estilos Sass del encabezado, el blog y el pie de página. |
| [`src/scripts/`](src/scripts/) | Comportamiento de la interfaz, configuración y normalización de datos de Blogger. |
| [`docs/`](docs/) | CSS y JavaScript compilados, imágenes y fuentes locales Rubik y Font Awesome Brands. |
| [`xml/`](xml/) | Archivo XML del tema de Blogger. |
| [`bitacora/`](bitacora/) | Historial de cambios y verificaciones. |

Para ver las imágenes y fuentes locales, coloca tus copias en `docs/blog-assets/` y `docs/header-assets/`. El repositorio incluye solo un marcador vacío en cada carpeta.

## Trabajo pendiente

- Integrar en el tema XML las vistas y los recursos preparados en la vista previa.
- Conectar la paginación del índice con el token de Blogger y cargar los contadores de comentarios desde Disqus.
- Conectar el formulario de suscripción a un servicio de correo si se habilita esa función. El formulario actual es de demostración.
