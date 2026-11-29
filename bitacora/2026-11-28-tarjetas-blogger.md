# Tarjetas reutilizables de Blogger

- Se habilitaron cinco tarjetas para el índice. Las tres entradas estándar y las dos especiales se conservan como contenido de respaldo.
- La respuesta de Blogger actualiza en el mismo DOM el título, el enlace, la fecha, las etiquetas, el extracto y la primera imagen. Se ocultan las tarjetas sobrantes en respuestas parciales. La paginación de ejemplo se oculta mientras se muestran publicaciones reales y queda pendiente conectar el token a la paginación.
- Se compiló con `npm run build`. Se probó la API real en Chrome a 390 y 1440 píxeles y se verificó la identidad de las cinco tarjetas, los enlaces de título y los nodos de imagen antes y después de la consulta. También se simularon una entrada sin imagen, una respuesta vacía y un error de la API.
