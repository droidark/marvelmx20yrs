# Contexto de Marvel MX 20 años

Esta es la guía para retomar el proyecto en otra sesión. Resume el estado del código y las decisiones acumuladas. Las entradas fechadas de esta carpeta conservan el historial de cada solicitud.

## Proyecto y vista previa

El proyecto es una vista previa local de una plantilla de Blogger. Usa Express 5 y Nunjucks para servir las páginas, TypeScript y esbuild para los scripts, y Sass y Bootstrap 5 para los estilos. Las versiones fijadas son Node.js 24.22.3 y npm 11.19.1. El proceso de desarrollo sirve en `127.0.0.1` con el puerto `3000` por defecto. La variable `PORT` permite cambiarlo. [Configuración](../package.json) · [README](../README.md)

- `npm ci` instala las dependencias cuando haga falta.
- `npm run dev` compila e inicia el servidor. Observa los cambios en `src/styles/` y `src/scripts/` para regenerar los recursos. Nunjucks vuelve a leer las vistas en cada petición. Para que Express lea cambios de rutas o de las constantes que importa en el servidor, hay que reiniciar el proceso de desarrollo.
- `npm run build` verifica TypeScript y genera `docs/marvelmx20yrs.min.css` y `docs/marvelmx20yrs.min.js`. Las vistas referencian esos archivos y Express sirve los recursos estáticos desde `docs/`. [Compilación y observación de archivos](../preview/assets.mjs) · [Servidor](../preview/server.mjs)
- `xml/` contiene un tema XML presente en el repositorio. La vista previa actual se renderiza desde Nunjucks. La integración del resultado con ese tema queda fuera del trabajo registrado en esta guía.

## Rutas y plantillas

| Ruta | Estado actual |
| --- | --- |
| [http://localhost:3000/](http://localhost:3000/) | Listado de entradas. Nunjucks crea cinco tarjetas iniciales. Al recibir Blogger la página actualiza esas mismas tarjetas. |
| [http://localhost:3000/post](http://localhost:3000/post) | Entrada individual de muestra basada en «Starcraft Tournament». Abre directamente con `/post`. |
| `GET /api/blogger/posts` | Consulta al listado de Blogger. Devuelve `items` y `nextPageToken`. |
| `GET /api/blogger/top-articles` | Consulta los IDs configurados de artículos destacados y devuelve `items` en el mismo orden. |

[Index](../preview/views/index.njk) · [Entrada individual](../preview/views/post.njk) · [Plantilla compartida](../preview/views/blog-layout.njk)

Las dos páginas comparten el encabezado, el bloque reservado para la futura imagen, el sidebar, el pie de página y el enlace para volver arriba. El sidebar pasa debajo del contenido principal a 850 px o menos. Los ejemplos del listado, los datos de respaldo de «Top Articles» y los datos estáticos de otras secciones viven en [blog-data.njk](../preview/views/blog-data.njk). Las portadas, miniaturas e imágenes de muestra se sirven desde `docs/blog-assets/`. Los logotipos y fuentes locales se sirven desde `docs/header-assets/`.

## Referencias visuales y decisiones

- El encabezado proviene de «About the Clan». En escritorio tiene navegación dividida, submenús, buscador a pantalla completa, panel lateral y una barra fija que reaparece al desplazarse. En móvil usa logotipo centrado y un menú desplegable con niveles. El fondo del área del logotipo es `#303032`. Los enlaces de navegación conservan los destinos de PlayerX, con Blog apuntando al listado local. [Referencia del encabezado](https://playerx.qodeinteractive.com/about-the-clan/) · [Plantilla](../preview/views/header.njk) · [Menú](../preview/views/header-menu.njk)
- El listado y el sidebar se basan en «Right Sidebar». El sidebar contiene perfil de autor, buscador, categorías, «Top Articles», partidas y un enlace a Qode Interactive en el bloque «Twitter Feed». Debajo del encabezado hay un bloque vacío con el sólido provisional `#1d4e63` para colocar la futura imagen. Las imágenes editoriales se mantienen como contenido. [Referencia del blog](https://playerx.qodeinteractive.com/blog/right-sidebar/) · [Listado](../preview/views/blog.njk) · [Sidebar](../preview/views/blog-sidebar.njk)
- El acento actual es `#1FFF0E` en lugar del rojo original. La etiqueta `.blog-category` usa ese verde con texto oscuro. En las tarjetas del índice, la fecha aparece en inglés sobre blanco y el autor de Blogger aparece tras «by» sobre verde, con los bordes inclinados de la referencia. El icono de comentarios junto a esos datos muestra `0` como valor provisional. [Estilos del blog](../src/styles/_blog.scss)
- El footer conserva la navegación, las redes y el campo de suscripción de la referencia. Su fondo sólido `#181818` corresponde al tono mediano de la textura original. El formulario valida el correo y muestra un mensaje de demostración. El encabezado y el footer comparten los enlaces sociales. [Footer](../preview/views/footer.njk) · [Redes](../preview/views/social-links.njk) · [Estilos del footer](../src/styles/_footer.scss)
- `/post` usa las clases `edgtf-blog-holder edgtf-blog-single edgtf-blog-single-standard` y presenta la portada, el texto, una cita, tres imágenes editoriales y la navegación «Previous». «Add Comment» se dejó como título en `#respond`. «Related Posts» y el formulario de comentarios quedaron fuera por indicación del usuario. La portada y el título de «Starcraft Tournament» enlazan a esta ruta en el contenido de respaldo del índice. Las entradas reales enlazan a la URL que entrega Blogger. [Referencia de la entrada](https://playerx.qodeinteractive.com/starcraft-tournament/) · [Plantilla](../preview/views/post.njk)
- El enlace `edgtf-back-to-top` aparece abajo a la derecha cuando hay desplazamiento y `scrollY + innerHeight / 2` alcanza `BACK_TO_TOP_THRESHOLD`, de valor `1000`. Devuelve el foco al inicio, funciona con teclado y respeta la preferencia de movimiento reducido. [Comportamiento del blog](../src/scripts/blog.ts)
- «About the Clan» también se usó inicialmente para implementar el cuerpo y la columna lateral. Ese trabajo se retiró tras la corrección de la referencia. Como respaldo del índice actual se mantienen cinco ejemplos de «Right Sidebar», incluidos la cita, el enlace y la galería. En «Digital Frenzy» se sustituyeron la portada y el audio originales por el reproductor 16:9 de YouTube con «Elephants Dream», ID `TLkA0RELQ1g`. El reproductor pertenece a ese ejemplo. [Historial de la versión retirada](2026-11-28-main-sidebar-clan.md) · [Cambio del video](2026-11-28-video-digital-frenzy.md)

## Blogger y renderizado

El navegador hace peticiones asíncronas a Express en el mismo origen. Express es quien consulta Google. La configuración vive en [constants.ts](../src/scripts/constants.ts) e incluye `BLOG_ID`, `API_KEY`, `MAX_POSTS_PER_PAGE`, `ORDER_BY`, `FETCH_IMAGES`, `POPULAR_POST_IDS`, `BLOGGER_EXCLUDED_IMAGE_URL` y `BACK_TO_TOP_THRESHOLD`. La clave se utiliza en el servidor y se comprobó que queda fuera del JavaScript compilado del navegador. El servidor comparte la ruta base de posts de Blogger v3 entre las dos consultas. [Servidor](../preview/server.mjs)

### Listado principal

1. Express consulta `/blogger/v3/blogs/{BLOG_ID}/posts` con `key`, `maxResults` (5), `orderBy` (`published`) y `fetchImages` configurables.
2. `loadBloggerPosts()` guarda las entradas normalizadas en memoria, en `bloggerPosts`. La interfaz `BloggerPost` expone `published`, `author` (nombre y URL opcional cuando hay autor), `url`, `title`, `content`, `labels` e `image`. `extractPostContent()` usa un fragmento de plantilla para quitar las etiquetas y recuperar texto plano con espacios entre bloques.
3. El token se guarda en `sessionStorage` con la clave `blogger:nextPageToken`. Si una respuesta correcta termina sin token, se elimina el valor anterior. El código todavía no envía `pageToken` a Google.
4. `renderBloggerPosts()` actualiza las cinco tarjetas existentes, incluidas sus imágenes y enlaces, sin reconstruir el listado. Muestra título, extracto, fecha, etiquetas, autor y el contador provisional de comentarios. Si hay menos de cinco entradas, oculta las tarjetas sobrantes. Una respuesta vacía muestra un mensaje. Ante un error de la consulta, se conservan los ejemplos. La paginación de ejemplo se oculta cuando se carga Blogger.

[Datos y normalización](../src/scripts/blogger.ts) · [Renderizado](../src/scripts/blog.ts)

### Top Articles

El sidebar reserva cinco filas desde el renderizado. Express lanza en paralelo una solicitud por ID a `/blogger/v3/blogs/{BLOG_ID}/posts/{POST_ID}`, con `key`, `fetchImages` y `fields=title,published,url,images(url)`. Conserva el orden de `POPULAR_POST_IDS`. En el navegador, `loadTopArticles()` normaliza cada resultado a `TopArticle` con `date`, `image`, `title` y `url`. `renderTopArticles()` reutiliza los nodos del sidebar en ambas páginas. En respuestas parciales se ocultan las filas sin resultado. Si falla toda la consulta quedan visibles los tres ejemplos del sidebar. [Normalización](../src/scripts/blogger.ts) · [Sidebar](../preview/views/blog-sidebar.njk)

### Portadas

El listado y «Top Articles» comparten la misma regla para el arreglo `images` de Blogger. Se usa la primera URL. Si coincide exactamente con `BLOGGER_EXCLUDED_IMAGE_URL`, que corresponde a la imagen `opcion2.jpg` indicada por el usuario, se usa la segunda. Si falta la imagen elegida, la tarjeta se muestra sin portada. El HTML de `content` se usa para generar el texto plano. [Regla de selección](../src/scripts/blogger.ts) · [Bitácora de imágenes](2026-11-28-seleccion-imagenes-blogger.md)

## Verificación y pendientes

Se contrastó esta guía con las rutas, plantillas, scripts y estilos actuales, y se verificaron los enlaces locales.

- En las tareas de implementación se ejecutó `npm run build`. Se probaron en Chrome el diseño responsive, la navegación del encabezado, los controles de galería y video, el enlace para volver arriba y la ruta `/post`. También se verificó la reutilización de las tarjetas con datos reales y se simularon fallos, respuestas parciales y respuestas vacías.
- La última comprobación de imágenes obtuvo cinco entradas del listado y cinco de «Top Articles». En el listado, tres entradas solo traían la imagen excluida y quedaron sin portada. Los cinco destacados tenían una imagen utilizable. Las cantidades dependen de la respuesta de Blogger.
- Queda pendiente conectar la paginación mediante `nextPageToken` y obtener los contadores de comentarios desde Disqus. El formulario de suscripción requiere un servicio de envío si se decide activarlo. También queda por colocar la imagen de fondo prevista en el bloque bajo el encabezado.
- Para retomar el trabajo, lee esta guía y revisa las fuentes enlazadas antes de cambiar el comportamiento. Al terminar cada solicitud, registra en español el resultado, las comprobaciones y los pendientes en un Markdown nuevo de `bitacora/` con formato `AAAA-MM-DD-tema.md`. Conserva las entradas anteriores y omite los valores de credenciales, identificadores sensibles y tokens. [Instrucciones del repositorio](../AGENTS.md)
