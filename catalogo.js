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
  {"id": "tm-01", "categoria": "toner-monocromo", "nombre": "TONER HP5000 BOTELLA (1 KG)", "codigo": "TM-01", "imagen": "assets/toner-hp5000-1kg.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-02", "categoria": "toner-monocromo", "nombre": "TONER H CF258X BOTELLA (1KG)", "codigo": "TM-02", "imagen": "assets/toner-cf258x-1kg.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-03", "categoria": "toner-monocromo", "nombre": "TONER H CF287X BOTELLA (1KG)", "codigo": "TM-03", "imagen": "assets/toner-cf287x-1kg.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-04", "categoria": "toner-monocromo", "nombre": "TONER SAMSUNG/XEROX/HP 105A 250GR", "codigo": "TM-04", "imagen": "assets/toner-no-magnetico-250g.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-05", "categoria": "toner-monocromo", "nombre": "TONER SAMSUNG/XEROX/HP 105A 1KG", "codigo": "TM-05", "imagen": "assets/toner-samsung-no-magnetico-1kg.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-06", "categoria": "toner-monocromo", "nombre": "TONER KYOCERA TK 250GR", "codigo": "TM-06", "imagen": "assets/toner-kyocera-tk-250g.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-07", "categoria": "toner-monocromo", "nombre": "TONER KYOCERA TK 1KG", "codigo": "TM-07", "imagen": "assets/toner-kyocera-tk-1kg.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-08", "categoria": "toner-monocromo", "nombre": "BROTHER TN2240 250GR", "codigo": "TM-08", "imagen": "assets/toner-brother-250g.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tm-09", "categoria": "toner-monocromo", "nombre": "BROTHER TN2240 1KG", "codigo": "TM-09", "imagen": "assets/toner-brother-tn2240-1kg.webp", "descripcion": "", "especificaciones": {"Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tc-01", "categoria": "toner-colores", "nombre": "TONER HP4525 100GR BK/CY/YE/MG", "codigo": "TC-01", "imagen": "assets/toner-color-hp-universal-100g.webp", "descripcion": "", "especificaciones": {"Color": "", "Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tc-02", "categoria": "toner-colores", "nombre": "TONER HP4525 250GR BK/CY/YE/MG", "codigo": "TC-02", "imagen": "assets/toner-color-hp4525-250g.webp", "descripcion": "", "especificaciones": {"Color": "", "Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
  {"id": "tc-03", "categoria": "toner-colores", "nombre": "TONER M2525 1KG BK/CY/YE/MG", "codigo": "TC-03", "imagen": "assets/toner-color-hp-m252-1kg.webp", "descripcion": "", "especificaciones": {"Color": "", "Compatibilidad": "", "Presentación": "", "Peso neto": "", "Rendimiento": ""}},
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
  {"id": "ti-01", "categoria": "tintas", "nombre": "TINTA UV 1 LITRO CY/MG/YE/BK", "codigo": "TI-01", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-02", "categoria": "tintas", "nombre": "TINTA COMP. 100ML CY/MG/YE/BK", "codigo": "TI-02", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-03", "categoria": "tintas", "nombre": "TINTA COMP. 127ML CY/MG/YE/BK", "codigo": "TI-03", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-04", "categoria": "tintas", "nombre": "TINTA COMP. HPGT 70ML CY/MG/YE/BK", "codigo": "TI-04", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-05", "categoria": "tintas", "nombre": "TINTA COMP. CANON 135ML BK", "codigo": "TI-05", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-06", "categoria": "tintas", "nombre": "TINTA COMP. CANON 70ML CY/MG/YE", "codigo": "TI-06", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-07", "categoria": "tintas", "nombre": "TINTA COMP. CAN-10 170ML BK", "codigo": "TI-07", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-08", "categoria": "tintas", "nombre": "TINTA COMP. CAN-10 170ML CY/MG/YE", "codigo": "TI-08", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-09", "categoria": "tintas", "nombre": "TINTA COMP. BROT. 100ML BK", "codigo": "TI-09", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-10", "categoria": "tintas", "nombre": "TINTA COMP. BROT. 100ML CY/MG/YE", "codigo": "TI-10", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "ti-11", "categoria": "tintas", "nombre": "TINTA SUBLIMACION 100ML CY/MG/YE/BK", "codigo": "TI-11", "imagen": "", "descripcion": "", "especificaciones": {"Color": "", "Tipo de tinta": "", "Contenido": "", "Compatibilidad": ""}},
  {"id": "it-01", "categoria": "impresoras-termicas", "nombre": "ROLLO TERMICO 80X80 (BOLSA X 5UND)", "codigo": "IT-01", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Tipo": "", "Ancho de impresión": "", "Conectividad": "", "Compatibilidad": ""}},
  {"id": "it-02", "categoria": "impresoras-termicas", "nombre": "ROLLO TERMICO 80X80 (CAJA X 20UND)", "codigo": "IT-02", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Tipo": "", "Ancho de impresión": "", "Conectividad": "", "Compatibilidad": ""}},
  {"id": "it-03", "categoria": "impresoras-termicas", "nombre": "IMPRESORA TERMICA PR-80V", "codigo": "IT-03", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Tipo": "", "Ancho de impresión": "", "Conectividad": "", "Compatibilidad": ""}},
  {"id": "ct-01", "categoria": "cartuchos-compatibles", "nombre": "TONER Q2612A", "codigo": "CT-01", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-02", "categoria": "cartuchos-compatibles", "nombre": "TONER CE278A", "codigo": "CT-02", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-03", "categoria": "cartuchos-compatibles", "nombre": "TONER TRIAL 85/35/36", "codigo": "CT-03", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-04", "categoria": "cartuchos-compatibles", "nombre": "TONER CF283A", "codigo": "CT-04", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-05", "categoria": "cartuchos-compatibles", "nombre": "TONER CF279A", "codigo": "CT-05", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-06", "categoria": "cartuchos-compatibles", "nombre": "TONER CF217A", "codigo": "CT-06", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-07", "categoria": "cartuchos-compatibles", "nombre": "TONER CF230A", "codigo": "CT-07", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-08", "categoria": "cartuchos-compatibles", "nombre": "TONER CF248A", "codigo": "CT-08", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-09", "categoria": "cartuchos-compatibles", "nombre": "TONER 05A/80A", "codigo": "CT-09", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-10", "categoria": "cartuchos-compatibles", "nombre": "TONER 05X/80X", "codigo": "CT-10", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-11", "categoria": "cartuchos-compatibles", "nombre": "TONER CF226A", "codigo": "CT-11", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-12", "categoria": "cartuchos-compatibles", "nombre": "TONER CF226X", "codigo": "CT-12", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-13", "categoria": "cartuchos-compatibles", "nombre": "TONER W1105A", "codigo": "CT-13", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-14", "categoria": "cartuchos-compatibles", "nombre": "TONER W1450A", "codigo": "CT-14", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-15", "categoria": "cartuchos-compatibles", "nombre": "TONER W1330A", "codigo": "CT-15", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-16", "categoria": "cartuchos-compatibles", "nombre": "TONER W1500A", "codigo": "CT-16", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-17", "categoria": "cartuchos-compatibles", "nombre": "TONER W1360A", "codigo": "CT-17", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ct-18", "categoria": "cartuchos-compatibles", "nombre": "TONER W1540A", "codigo": "CT-18", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Color": "", "Compatibilidad": "", "Rendimiento": ""}},
  {"id": "ci-01", "categoria": "tanque-ciss", "nombre": "TANQUE CISS CANON-HP", "codigo": "CI-01", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Capacidad": "", "Número de compartimentos": "", "Compatibilidad": ""}},
  {"id": "ci-02", "categoria": "tanque-ciss", "nombre": "TANQUE CISS EPSON", "codigo": "CI-02", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Capacidad": "", "Número de compartimentos": "", "Compatibilidad": ""}},
  {"id": "li-01", "categoria": "limpieza", "nombre": "ALCOHOL ISOPROPILICO 410 ML", "codigo": "LI-01", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-02", "categoria": "limpieza", "nombre": "ALCOHOL ISOPROPILICO 910 ML", "codigo": "LI-02", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-03", "categoria": "limpieza", "nombre": "SILICONA CON ATOMIZADOR 240 ML", "codigo": "LI-03", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-04", "categoria": "limpieza", "nombre": "SILICONA DE LIMPIEZA 1 LITRO", "codigo": "LI-04", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-05", "categoria": "limpieza", "nombre": "SILICONA DE LIMPIEZA - 1 GALON", "codigo": "LI-05", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-06", "categoria": "limpieza", "nombre": "LIMPIADOR LCD CON ATOMIZADOR 120 ML", "codigo": "LI-06", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-07", "categoria": "limpieza", "nombre": "LIMPIADOR LCD 1 LITRO", "codigo": "LI-07", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-08", "categoria": "limpieza", "nombre": "LIMPIADOR LCD 1 GALON", "codigo": "LI-08", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-09", "categoria": "limpieza", "nombre": "LIMPIADOR DE ULTRASONIDO", "codigo": "LI-09", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-10", "categoria": "limpieza", "nombre": "WASHING 1 LITRO", "codigo": "LI-10", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "li-11", "categoria": "limpieza", "nombre": "WASHING 1 GALON", "codigo": "LI-11", "imagen": "", "descripcion": "", "especificaciones": {"Tipo": "", "Contenido": "", "Compatibilidad": "", "Aplicación": ""}},
  {"id": "ep-01", "categoria": "impresoras-epson", "nombre": "IMPRESORA EPSON L4360", "codigo": "EP-01", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Tecnología de impresión": "", "Resolución": "", "Conectividad": "", "Formato de papel": ""}},
  {"id": "ep-02", "categoria": "impresoras-epson", "nombre": "IMPRESORA EPSON L3350", "codigo": "EP-02", "imagen": "", "descripcion": "", "especificaciones": {"Modelo": "", "Tecnología de impresión": "", "Resolución": "", "Conectividad": "", "Formato de papel": ""}}
];
