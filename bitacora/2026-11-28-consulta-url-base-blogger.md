# Consulta sobre la URL base de Blogger

Se revisaron los usos de la URL base de Blogger. Actualmente se construye en una sola ruta de Express, que también podrá reutilizarse para la paginación. Se recomendó extraer la base a `BLOGGER_API_BASE_URL` cuando se añadan otros endpoints de Blogger. La solicitud se resolvió como consulta.
