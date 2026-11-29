# Encabezado de PlayerX

- Se reprodujo el encabezado de «About The Clan» en la vista previa de Nunjucks. La versión de escritorio incluye navegación dividida, submenús, buscador a pantalla completa, panel lateral y barra fija al desplazarse. La versión móvil incluye el logotipo centrado y un menú con subniveles.
- Se sustituyó la textura CSS detrás del logotipo por el color sólido `#303032`. Los logotipos y las fuentes se sirven localmente. Los enlaces y el formulario de búsqueda usan los destinos de PlayerX.
- Se compiló con `npm run build` en Node.js 24.22.3. En Chrome se probaron ocho anchos de 320 a 1920 píxeles, la navegación con puntero y teclado, la apertura y el cierre del buscador y del panel, y la reaparición de las barras al desplazarse. También se comprobó el acceso a submenús en una ventana baja.
