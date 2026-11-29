# Consulta del CDN para Font Awesome Brands

Se verificó que jsDelivr sirve `fa-brands-400.woff2` de Font Awesome Free 6.7.2 con HTTP 200, tipo `font/woff2` y CORS habilitado. El archivo difiere del local y contiene los seis códigos de iconos que usan las plantillas. Para cargarlo desde el CDN se puede cambiar el `src` del bloque `@font-face` de `Header Brands`.

La consulta se resolvió sin cambiar la configuración de fuentes.
