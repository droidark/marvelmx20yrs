# Retiro de la excepción de portada de Blogger

Se quitó la excepción de `opcion2.jpg` y su constante. El listado y «Top Articles» seleccionan la primera imagen de Blogger cuando su URL es HTTP o HTTPS. Esta regla sustituye la selección documentada en la [guía de contexto](2026-11-28-contexto-del-proyecto.md#portadas).

Se ejecutó `npm run build` y se probaron ambos flujos con respuestas simuladas. En ambos se seleccionó `opcion2.jpg` cuando era la primera imagen, incluso cuando era la única. También se comprobaron las URLs relativas y las entradas sin portada.
