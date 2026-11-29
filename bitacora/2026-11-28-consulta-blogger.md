# Consulta de entradas de Blogger

- Se añadió la carga asíncrona del listado mediante `/api/blogger/posts`. Express consulta Blogger con las constantes del proyecto y la clave se excluye del JavaScript del navegador.
- Se definió `BloggerPost` con fecha, URL, título, contenido en texto plano, etiquetas y URL de la primera imagen. Las entradas se guardan en memoria y el token de paginación queda en `sessionStorage` bajo `blogger:nextPageToken`.
- Se comprobó la consulta real, que devolvió cinco entradas y un token de página siguiente. En Chrome se verificaron el almacenamiento del token y la normalización con ejemplos de HTML, etiquetas e imágenes. Se comprobó la compilación y se reinició el servidor local.
- Quedan para una solicitud posterior la presentación de las entradas de Blogger y el uso del token para navegar a la siguiente página.
