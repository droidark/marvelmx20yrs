# Preparación del commit inicial

Se preparó la vista previa para el primer commit en `feat/local-preview`. Se trasladaron los 23 archivos de `docs/blog-assets/` y `docs/header-assets/` al respaldo local ignorado `.local-assets/`. Cada carpeta de recursos conserva un marcador vacío para que Git registre su estructura.

La clave de Blogger se movió a `.env.local`, ignorado por Git, y el servidor ahora la lee de `BLOGGER_API_KEY`. Se documentó esta configuración en el README.

Pasó `npm run build`. Las dos páginas respondieron con HTTP 200 con y sin la variable. Las rutas de Blogger respondieron con HTTP 200 con la variable y HTTP 503 sin ella. El destino de publicación es `origin/feat/local-preview`.
