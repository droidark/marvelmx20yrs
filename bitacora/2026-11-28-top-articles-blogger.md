# Artículos destacados de Blogger

Se añadieron dos filas reutilizables al bloque «Top Articles» del sidebar compartido. Express consulta en paralelo los cinco IDs configurados y conserva su orden. La interfaz `TopArticle` contiene `date`, `image`, `title` y `url`. Los datos actualizan las filas existentes y los ejemplos se conservan como respaldo si falla toda la consulta.

Se compiló con `npm run build` y se reinició la vista previa. La API real devolvió cinco entradas con imagen. En Chrome se verificaron el orden y la reutilización de filas en `/` y `/post`, además de una respuesta parcial sin imagen y el respaldo ante un fallo.
