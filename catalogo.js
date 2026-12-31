// EDITA AQUÍ LAS CATEGORÍAS Y LOS PRODUCTOS.
// Cada producto tiene su propia ficha. Los campos vacíos aparecen como "Por completar".
// Para sustituir una imagen genérica, escribe la ruta de la foto en "imagen", por ejemplo "assets/mi-producto.webp".
// Los códigos iniciales son referencias internas de ejemplo, no códigos reales de fabricante.

const CATEGORIAS = [
  {
    "id": "toner-monocromo",
    "titulo": "TONER PARA RECARGAR - MONOCROMO",
    "foto": 0,
    "campos": [
      "Compatibilidad",
      "Presentación",
      "Peso neto",
      "Rendimiento"
    ]
  },
  {
    "id": "toner-colores",
    "titulo": "TONER PARA RECARGAR - COLORES",
    "foto": 1,
    "campos": [
      "Color",
      "Compatibilidad",
      "Presentación",
      "Peso neto",
      "Rendimiento"
    ]
  },
  {
    "id": "drum-mitsubishi",
    "titulo": "DRUM MITSUBISHI",
    "foto": 2,
    "campos": [
      "Modelo",
      "Compatibilidad",
      "Dimensiones",
      "Rendimiento"
    ]
  },
  {
    "id": "drum-oem-color",
    "titulo": "DRUM OEM COLOR",
    "foto": 3,
    "campos": [
      "Modelo",
      "Color",
      "Compatibilidad",
      "Rendimiento"
    ]
  },
  {
    "id": "tintas",
    "titulo": "TINTAS",
    "foto": 4,
    "campos": [
      "Color",
      "Tipo de tinta",
      "Contenido",
      "Compatibilidad"
    ]
  },
  {
    "id": "impresoras-termicas",
    "titulo": "IMPRESORAS TÉRMICAS E INSUMOS",
    "foto": 5,
    "campos": [
      "Modelo",
      "Tipo",
      "Ancho de impresión",
      "Conectividad",
      "Compatibilidad"
    ]
  },
  {
    "id": "cartuchos-compatibles",
    "titulo": "CARTUCHOS COMPATIBLES DE TONER",
    "foto": 6,
    "campos": [
      "Modelo",
      "Color",
      "Compatibilidad",
      "Rendimiento"
    ]
  },
  {
    "id": "tanque-ciss",
    "titulo": "TANQUE PARA CISS",
    "foto": 7,
    "campos": [
      "Modelo",
      "Capacidad",
      "Número de compartimentos",
      "Compatibilidad"
    ]
  },
  {
    "id": "limpieza",
    "titulo": "LIMPIEZA PARA IMPRESORAS Y CABEZALES",
    "foto": 8,
    "campos": [
      "Tipo",
      "Contenido",
      "Compatibilidad",
      "Aplicación"
    ]
  },
  {
    "id": "impresoras-epson",
    "titulo": "IMPRESORAS EPSON",
    "foto": 9,
    "campos": [
      "Modelo",
      "Tecnología de impresión",
      "Resolución",
      "Conectividad",
      "Formato de papel"
    ]
  }
];

const PRODUCTOS = [
  {"id": "tm-01", "categoria": "toner-monocromo", "nombre": "TÓNER HP5000 BOTELLA (1 KG)", "codigo": "TM-01", "imagen": "assets/toner-hp5000-1kg.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-02", "categoria": "toner-monocromo", "nombre": "TÓNER H CF258X BOTELLA (1KG)", "codigo": "TM-02", "imagen": "assets/toner-cf258x-1kg.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-03", "categoria": "toner-monocromo", "nombre": "TÓNER H CF287X BOTELLA (1KG)", "codigo": "TM-03", "imagen": "assets/toner-cf287x-1kg.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-04", "categoria": "toner-monocromo", "nombre": "TÓNER SAMSUNG/XEROX/HP 105A 250GR", "codigo": "TM-04", "imagen": "assets/toner-no-magnetico-250g.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-05", "categoria": "toner-monocromo", "nombre": "TÓNER SAMSUNG/XEROX/HP 105A 1KG", "codigo": "TM-05", "imagen": "assets/toner-samsung-no-magnetico-1kg.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-06", "categoria": "toner-monocromo", "nombre": "TÓNER KYOCERA TK 250GR", "codigo": "TM-06", "imagen": "assets/toner-kyocera-tk-250g.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-07", "categoria": "toner-monocromo", "nombre": "TÓNER KYOCERA TK 1KG", "codigo": "TM-07", "imagen": "assets/toner-kyocera-tk-1kg.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-08", "categoria": "toner-monocromo", "nombre": "BROTHER TN2240 250GR", "codigo": "TM-08", "imagen": "assets/toner-brother-250g.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-09", "categoria": "toner-monocromo", "nombre": "BROTHER TN2240 1KG", "codigo": "TM-09", "imagen": "assets/toner-brother-tn2240-1kg.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tc-01", "categoria": "toner-colores", "nombre": "Tóner de color 01", "codigo": "TC-01", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tc-02", "categoria": "toner-colores", "nombre": "Tóner de color 02", "codigo": "TC-02", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tc-03", "categoria": "toner-colores", "nombre": "Tóner de color 03", "codigo": "TC-03", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "dm-01", "categoria": "drum-mitsubishi", "nombre": "Drum Mitsubishi 01", "codigo": "DM-01", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Compatibilidad": "", "Dimensiones": "", "Rendimiento": ""}},
  {"id": "dm-02", "categoria": "drum-mitsubishi", "nombre": "Drum Mitsubishi 02", "codigo": "DM-02", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Compatibilidad": "", "Dimensiones": "", "Rendimiento": ""}},
  {"id": "dm-03", "categoria": "drum-mitsubishi", "nombre": "Drum Mitsubishi 03", "codigo": "DM-03", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Compatibilidad": "", "Dimensiones": "", "Rendimiento": ""}},
  {"id": "dm-04", "categoria": "drum-mitsubishi", "nombre": "Drum Mitsubishi 04", "codigo": "DM-04", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Compatibilidad": "", "Dimensiones": "", "Rendimiento": ""}},
  {"id": "dm-05", "categoria": "drum-mitsubishi", "nombre": "Drum Mitsubishi 05", "codigo": "DM-05", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Compatibilidad": "", "Dimensiones": "", "Rendimiento": ""}},
  {"id": "dm-06", "categoria": "drum-mitsubishi", "nombre": "Drum Mitsubishi 06", "codigo": "DM-06", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Compatibilidad": "", "Dimensiones": "", "Rendimiento": ""}},
  {"id": "dm-07", "categoria": "drum-mitsubishi", "nombre": "Drum Mitsubishi 07", "codigo": "DM-07", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Compatibilidad": "", "Dimensiones": "", "Rendimiento": ""}},
  {"id": "dm-08", "categoria": "drum-mitsubishi", "nombre": "Drum Mitsubishi 08", "codigo": "DM-08", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Compatibilidad": "", "Dimensiones": "", "Rendimiento": ""}},
  {"id": "dm-09", "categoria": "drum-mitsubishi", "nombre": "Drum Mitsubishi 09", "codigo": "DM-09", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Compatibilidad": "", "Dimensiones": "", "Rendimiento": ""}},
  {"id": "do-01", "categoria": "drum-oem-color", "nombre": "Drum OEM color 01", "codigo": "DO-01", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "do-02", "categoria": "drum-oem-color", "nombre": "Drum OEM color 02", "codigo": "DO-02", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "do-03", "categoria": "drum-oem-color", "nombre": "Drum OEM color 03", "codigo": "DO-03", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "do-04", "categoria": "drum-oem-color", "nombre": "Drum OEM color 04", "codigo": "DO-04", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ti-01", "categoria": "tintas", "nombre": "Tinta 01", "codigo": "TI-01", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-02", "categoria": "tintas", "nombre": "Tinta 02", "codigo": "TI-02", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-03", "categoria": "tintas", "nombre": "Tinta 03", "codigo": "TI-03", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-04", "categoria": "tintas", "nombre": "Tinta 04", "codigo": "TI-04", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-05", "categoria": "tintas", "nombre": "Tinta 05", "codigo": "TI-05", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-06", "categoria": "tintas", "nombre": "Tinta 06", "codigo": "TI-06", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-07", "categoria": "tintas", "nombre": "Tinta 07", "codigo": "TI-07", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-08", "categoria": "tintas", "nombre": "Tinta 08", "codigo": "TI-08", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-09", "categoria": "tintas", "nombre": "Tinta 09", "codigo": "TI-09", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-10", "categoria": "tintas", "nombre": "Tinta 10", "codigo": "TI-10", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "it-01", "categoria": "impresoras-termicas", "nombre": "Impresión térmica 01", "codigo": "IT-01", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Tipo": "", "Ancho de impresión": "", "Conectividad": "", "Compatibilidad": ""}},
  {"id": "it-02", "categoria": "impresoras-termicas", "nombre": "Impresión térmica 02", "codigo": "IT-02", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Tipo": "", "Ancho de impresión": "", "Conectividad": "", "Compatibilidad": ""}},
  {"id": "it-03", "categoria": "impresoras-termicas", "nombre": "Impresión térmica 03", "codigo": "IT-03", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Tipo": "", "Ancho de impresión": "", "Conectividad": "", "Compatibilidad": ""}},
  {"id": "ct-01", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 01", "codigo": "CT-01", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-02", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 02", "codigo": "CT-02", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-03", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 03", "codigo": "CT-03", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-04", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 04", "codigo": "CT-04", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-05", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 05", "codigo": "CT-05", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-06", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 06", "codigo": "CT-06", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-07", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 07", "codigo": "CT-07", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-08", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 08", "codigo": "CT-08", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-09", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 09", "codigo": "CT-09", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-10", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 10", "codigo": "CT-10", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-11", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 11", "codigo": "CT-11", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-12", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 12", "codigo": "CT-12", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-13", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 13", "codigo": "CT-13", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-14", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 14", "codigo": "CT-14", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-15", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 15", "codigo": "CT-15", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-16", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 16", "codigo": "CT-16", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-17", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 17", "codigo": "CT-17", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-18", "categoria": "cartuchos-compatibles", "nombre": "Cartucho compatible 18", "codigo": "CT-18", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ci-01", "categoria": "tanque-ciss", "nombre": "Tanque CISS 01", "codigo": "CI-01", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Capacidad": "", "Número de compartimentos": "", "Compatibilidad": ""}},
  {"id": "ci-02", "categoria": "tanque-ciss", "nombre": "Tanque CISS 02", "codigo": "CI-02", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Capacidad": "", "Número de compartimentos": "", "Compatibilidad": ""}},
  {"id": "li-01", "categoria": "limpieza", "nombre": "Producto de limpieza 01", "codigo": "LI-01", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-02", "categoria": "limpieza", "nombre": "Producto de limpieza 02", "codigo": "LI-02", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-03", "categoria": "limpieza", "nombre": "Producto de limpieza 03", "codigo": "LI-03", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-04", "categoria": "limpieza", "nombre": "Producto de limpieza 04", "codigo": "LI-04", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-05", "categoria": "limpieza", "nombre": "Producto de limpieza 05", "codigo": "LI-05", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-06", "categoria": "limpieza", "nombre": "Producto de limpieza 06", "codigo": "LI-06", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-07", "categoria": "limpieza", "nombre": "Producto de limpieza 07", "codigo": "LI-07", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-08", "categoria": "limpieza", "nombre": "Producto de limpieza 08", "codigo": "LI-08", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-09", "categoria": "limpieza", "nombre": "Producto de limpieza 09", "codigo": "LI-09", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-10", "categoria": "limpieza", "nombre": "Producto de limpieza 10", "codigo": "LI-10", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-11", "categoria": "limpieza", "nombre": "Producto de limpieza 11", "codigo": "LI-11", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "ep-01", "categoria": "impresoras-epson", "nombre": "Impresora Epson 01", "codigo": "EP-01", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Tecnología de impresión": "", "Resolución": "", "Conectividad": "", "Formato de papel": ""}},
  {"id": "ep-02", "categoria": "impresoras-epson", "nombre": "Impresora Epson 02", "codigo": "EP-02", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Tecnología de impresión": "", "Resolución": "", "Conectividad": "", "Formato de papel": ""}}
];
