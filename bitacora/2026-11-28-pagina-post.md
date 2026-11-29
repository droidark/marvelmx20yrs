# Página individual del blog

- Se creó la ruta `/post` a partir de «Starcraft Tournament» de PlayerX. Las dos páginas comparten el encabezado, el espacio bajo el encabezado, el sidebar y el footer mediante una plantilla Nunjucks.
- El main conserva las clases solicitadas, la portada, el contenido editorial, la cita, las imágenes y la navegación anterior. Se omitieron «Related Posts» y el formulario de comentarios. «Add Comment» es un título.
- Se enlazaron a la nueva ruta la portada y el título de «Starcraft Tournament» en el listado. El enlace de comentarios apunta al título «Add Comment».
- Se compiló el proyecto, se reinició la vista previa y se verificaron las rutas `/` y `/post`, los enlaces, la carga de imágenes y el diseño responsive en Chrome de 320 a 1440 píxeles. El servidor quedó activo en http://localhost:3000/post.
