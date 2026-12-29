# Catálogo Visual Systems

Página estática para GitHub Pages, adaptable a celulares, tabletas y ordenadores. Contiene 10 categorías y 71 fichas de producto. No requiere servidor, base de datos ni instalar dependencias.

## Ver en tu computadora

Descomprime el ZIP y abre `index.html` con tu navegador. Para probar con un servidor local, opcionalmente desde esa carpeta ejecuta `python -m http.server 8000` y abre `http://localhost:8000`.

## Publicar en GitHub Pages

1. En GitHub, crea un repositorio público nuevo (por ejemplo `visual-systems-catalogo`) o utiliza el repositorio de tu web actual, guardando una copia de su contenido.
2. Sube **el contenido de esta carpeta**, no la carpeta contenedora, a la raíz del repositorio: `index.html`, `producto.html`, `catalogo.js`, `app.js`, `styles.css`, `assets/` y `.nojekyll`.
3. En `Settings` > `Pages`, elige `Deploy from a branch`, rama `main` y carpeta `/(root)`. Guarda.
4. Espera la publicación y abre la dirección que GitHub Pages te muestre.

## Cómo editar un producto

1. Abre `catalogo.js`. Cada objeto de la lista `PRODUCTOS` corresponde a un producto. Se identifica por su `id`, categoría y referencia. No cambies la ID ni categoría a menos que quieras modificar sus enlaces.
2. Sustituye `nombre`, `codigo` y `descripcion` por los datos correctos. Escribe especificaciones reales dentro de `especificaciones` (puedes agregar, editar o eliminar campos). Los valores vacíos se verán como «Por completar».
3. Guarda una fotografía del producto en la carpeta `assets` y cambia `imagen` a la ruta relativa, p. ej. `assets/toner-x.webp`. Si dejas el valor vacío, se seguirá mostrando la foto genérica de la categoría.
4. Guarda los cambios y súbelos al repositorio. GitHub Pages actualizará la web.

Ejemplo de campos (solo valores de ejemplo, no especificaciones reales):

```js
{"id":"tm-01","categoria":"toner-monocromo","nombre":"[Nombre del producto]","codigo":"[Referencia real]","imagen":"assets/mi-producto.webp","descripcion":"[Descripción real]","especificaciones":{"Compatibilidad":"[Modelos]","Presentación":"[Presentación]","Peso neto":"[Peso]","Rendimiento":"[Rendimiento]"}}
```

## Personalización

- Colores: variables al inicio de `styles.css`, especialmente `--blue` y `--cyan`.
- Nombre comercial, leyenda y encabezado: editar tanto `index.html` como `producto.html`. Se ha utilizado la marca Visual Systems y la leyenda de envíos a todo el país; el monograma es provisional.
- Las referencias como TM-01 y las fotos genéricas sirven para estructurar el catálogo; no son identificadores reales ni garantizan compatibilidad.
- Las cantidades de productos y nombres de categorías son las solicitadas; se corrigió la errata tipográfica de «impresores térmicas» a «impresoras térmicas».
