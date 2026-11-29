# Selección de imágenes de Blogger

El listado principal envía `fetchImages` con el valor de `FETCH_IMAGES`. El listado y «Top Articles» comparten una función que toma la primera URL de `images`, o la segunda cuando la primera coincide exactamente con la URL excluida. El HTML del cuerpo se usa para obtener texto plano.

Se reinició la vista previa, se compiló con `npm run build` y se comprobó la selección en Chrome con datos reales y ejemplos. En la respuesta actual, tres entradas principales solo traían la imagen excluida y se mostraron sin portada. Los cinco artículos destacados tenían una imagen utilizable.
