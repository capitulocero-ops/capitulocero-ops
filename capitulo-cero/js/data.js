// ===========================================================================
// Capítulo Cero — Configuración, tema, episodios y estantería
// Archivo sincronizado con las ediciones actuales de tu blog.
// ===========================================================================

const defaultSiteConfig = {
  "brandName": "Capítulo Cero",
  "logoUrl": "",
  "heroBgUrl": "",
  "heroEyebrow": "Empieza de nuevo escuchando nuestro",
  "heroWord1": "POD",
  "heroWord2": "CAST",
  "heroShowMic": true,
  "heroDescription": "Libros reales, pausas necesarias y una conversación cercana para acompañarte cuando toca empezar un nuevo capítulo.",
  "heroScrollLabel": "Notas & Blog",
  "drawerQuote": "“Una conversación cercana para acompañarte cuando toca empezar un nuevo capítulo.”",
  "drawerSeason": "Temporada 01 · Ciudad de México",
  "blogEyebrow": "Bitácora Literaria & Ensayos",
  "blogTitlePrefix": "Cuaderno de",
  "blogTitleAccent": "Capítulo Cero",
  "blogDescription": "Ensayos breves, reseñas honestas y notas de cada episodio para leer con calma mientras suena la conversación.",
  "categories": [
    "Nuevos comienzos",
    "Libros reales",
    "Pausas necesarias"
  ],
  "featuredEpisodeId": 0,
  "bookshelfEyebrow": "Libros Reales",
  "bookshelfTitle": "La mesa de noche de Capítulo Cero",
  "bookshelfDescription": "Obras subrayadas que inspiraron nuestras conversaciones recientes. Haz clic en cualquiera para ir al capítulo correspondiente.",
  "newsletterEyebrow": "Carta Dominical",
  "newsletterTitle": "Recibe cada nuevo capítulo en tu correo",
  "newsletterDescription": "Sin ruido ni algoritmos. Una carta cada domingo con el nuevo episodio, tres fragmentos subrayados y una pregunta para tu semana.",
  "newsletterBtnText": "Suscribirme",
  "footerTagline": "— Libros reales y pausas necesarias.",
  "adminKeyEncoded": "MDAwMA=="
};

const defaultThemeConfig = {
  "accentHex": "#df7e26",
  "bgHex": "#161310",
  "textHex": "#ece7df"
};

const defaultEpisodes = [
  {
    "id": 0,
    "number": "Ep. 01",
    "category": "Nuevos comienzos",
    "date": "18 Dic, 2026",
    "readTime": "6 min de lectura",
    "durationSec": 1725,
    "initialSec": 252,
    "title": "El arte de volver a la página uno sin miedo al borrón",
    "shortLabel": "Ep. 01 · El arte de volver a la página uno",
    "book": "Una habitación propia — Virginia Woolf",
    "audioUrl": "",
    "audioName": "",
    "coverUrl": "",
    "excerpt": "Hay etapas en las que insistir en un párrafo mal escrito solo agota la voz. Hablamos sobre cerrar el cuaderno a tiempo y abrir una hoja limpia con más oficio.",
    "quote": "Empezar de nuevo no borra el camino: te entrega el mapa que no tenías la primera vez.",
    "paragraphs": [
      "Solemos imaginar los reinicios como grandes rupturas teatrales, cuando en la vida real casi siempre empiezan en silencio: una taza tibia sobre la mesa, un cajón que finalmente se ordena o un libro abandonado que volvemos a abrir en el capítulo uno.",
      "En este primer episodio conversamos sobre la culpa que acompaña al cambio de rumbo. La cultura de la productividad nos exige sostener cada decisión para siempre, pero la literatura nos enseña algo distinto: los mejores personajes evolucionan precisamente cuando aceptan que la historia tomó un giro inesperado.",
      "Virginia Woolf escribía sobre la necesidad de contar con espacio propio y tiempo sin interrupciones para pensar con honestidad. Hoy ese cuarto propio también puede ser una pausa semanal donde te permites revisar qué párrafos ya no te representan y cuáles merecen ser reescritos con calma."
    ],
    "timestamps": [
      {
        "timeSec": 45,
        "label": "00:45 · Por qué nos cuesta soltar el borrador"
      },
      {
        "timeSec": 252,
        "label": "04:12 · La diferencia entre rendirse y empezar de nuevo"
      },
      {
        "timeSec": 710,
        "label": "11:50 · Lectura comentada de Virginia Woolf"
      },
      {
        "timeSec": 1290,
        "label": "21:30 · Tres preguntas para tu capítulo cero"
      }
    ],
    "comments": [
      {
        "author": "Mariana G.",
        "text": "Me acompañó camino a casa justo en una semana de muchos cambios. Gracias por la calma."
      },
      {
        "author": "Diego R.",
        "text": "Subrayé la frase del mapa que no tenías la primera vez."
      }
    ]
  },
  {
    "id": 1,
    "number": "Ep. 02",
    "category": "Libros reales",
    "date": "11 Dic, 2026",
    "readTime": "5 min de lectura",
    "durationSec": 1580,
    "initialSec": 0,
    "title": "Subrayar con lápiz: la conversación secreta con los libros que nos salvan",
    "shortLabel": "Ep. 02 · Subrayar con lápiz",
    "book": "El infinito en un junco — Irene Vallejo",
    "audioUrl": "",
    "audioName": "",
    "coverUrl": "",
    "excerpt": "Los márgenes anotados guardan la memoria de quiénes fuimos al leer una frase. Un ensayo sobre bibliotecas vivas, préstamos generosos y relecturas honestas.",
    "quote": "Un libro prestado con notas a lápiz es una carta que se contesta años después.",
    "paragraphs": [
      "Existe un debate antiguo entre quienes mantienen sus ejemplares impecables y quienes doblan esquinas y llenan los márgenes de fechas. En Capítulo Cero nos inclinamos por el papel vivido: las marcas discretas convierten una edición en un diario compartido.",
      "Repasamos algunos pasajes de Irene Vallejo para recordar que la lectura nació como un gesto colectivo y resistente. Volver a un libro que leíste hace cinco años revela cuánto cambiaron tus preguntas, incluso cuando las palabras permanecen idénticas.",
      "Al final del episodio te proponemos elegir un libro de tu repisa, buscar un párrafo subrayado y escribir en una hoja aparte por qué hoy te suena diferente."
    ],
    "timestamps": [
      {
        "timeSec": 30,
        "label": "00:30 · Rituales de lectura nocturna"
      },
      {
        "timeSec": 420,
        "label": "07:00 · Los libros como refugio portátil"
      },
      {
        "timeSec": 980,
        "label": "16:20 · Qué revela una relectura después de años"
      }
    ],
    "comments": [
      {
        "author": "Sofía L.",
        "text": "Siempre anoto la ciudad donde estoy terminando cada libro."
      }
    ]
  },
  {
    "id": 2,
    "number": "Ep. 03",
    "category": "Pausas necesarias",
    "date": "04 Dic, 2026",
    "readTime": "4 min de lectura",
    "durationSec": 1395,
    "initialSec": 0,
    "title": "El peso del silencio entre dos capítulos importantes",
    "shortLabel": "Ep. 03 · El peso del silencio",
    "book": "El libro del desasosiego — Fernando Pessoa",
    "audioUrl": "",
    "audioName": "",
    "coverUrl": "",
    "excerpt": "No todo momento de quietud es estancamiento. Aprendemos a habitar los intermedios antes de llenar la agenda con respuestas apresuradas.",
    "quote": "La pausa no detiene la música: le da forma para que puedas escucharla.",
    "paragraphs": [
      "Vivimos rodeados de pantallas que confunden el descanso con el desplazamiento infinito. Cuando finalmente apagamos el ruido, aparece un silencio incómodo que en realidad es el espacio donde decantan las ideas.",
      "En este episodio leemos fragmentos breves de Fernando Pessoa y exploramos pequeñas rutinas de desconexión: caminar sin audífonos una cuadra, escribir tres líneas a mano al despertar y aceptar que no todas las decisiones tienen que cerrarse hoy.",
      "Las transiciones piden paciencia. Igual que en la narración literaria, el espacio en blanco antes del siguiente título prepara al lector para recibir lo que viene."
    ],
    "timestamps": [
      {
        "timeSec": 60,
        "label": "01:00 · Por qué le tememos al tiempo sin agenda"
      },
      {
        "timeSec": 540,
        "label": "09:00 · Lectura breve de Pessoa"
      },
      {
        "timeSec": 1080,
        "label": "18:00 · Una pausa práctica para esta semana"
      }
    ],
    "comments": [
      {
        "author": "Tomás P.",
        "text": "Perfecto para escucharlo un domingo por la mañana con café."
      }
    ]
  },
  {
    "id": 3,
    "number": "Ep. 04",
    "category": "Libros reales",
    "date": "27 Nov, 2026",
    "readTime": "5 min de lectura",
    "durationSec": 1460,
    "initialSec": 0,
    "title": "Cartas que nunca enviamos: escribir para ordenar el caos",
    "shortLabel": "Ep. 04 · Cartas que nunca enviamos",
    "book": "Cartas a un joven poeta — Rainer Maria Rilke",
    "audioUrl": "",
    "audioName": "",
    "coverUrl": "",
    "excerpt": "La correspondencia íntima como herramienta de claridad mental y compañía. Una charla sobre preguntas que se habitan con el tiempo.",
    "quote": "Vive ahora las preguntas; quizá poco a poco, sin advertirlo, vayas viviendo la respuesta.",
    "paragraphs": [
      "Escribir una carta que nadie va a recibir tiene una libertad particular: no necesitas convencer, impresionar ni sonar resuelto. Solo poner sobre el papel la verdad tal como se siente en ese instante.",
      "Revisamos la correspondencia entre Rilke y Franz Xaver Kappus para subrayar la paciencia que exige cualquier proceso creativo o personal. A veces una conversación honesta contigo mismo vale más que diez consejos externos.",
      "Antes de cerrar el capítulo, te dejamos una consigna sencilla: redactar media página dirigida a la versión de ti que estaba empezando el año."
    ],
    "timestamps": [
      {
        "timeSec": 50,
        "label": "00:50 · El valor de escribir sin audiencia"
      },
      {
        "timeSec": 495,
        "label": "08:15 · Rilke y el arte de esperar respuestas"
      },
      {
        "timeSec": 1120,
        "label": "18:40 · Ejercicio de carta al cierre de ciclo"
      }
    ],
    "comments": []
  }
];

const defaultBookshelf = [
  {
    "id": 0,
    "tag": "Episodio 01",
    "year": "1929",
    "title": "Una habitación propia",
    "author": "Virginia Woolf",
    "description": "Un ensayo luminoso sobre el espacio mental y material necesario para crear y empezar de nuevo.",
    "coverUrl": "",
    "linkedEpisodeId": 0
  },
  {
    "id": 1,
    "tag": "Episodio 02",
    "year": "2019",
    "title": "El infinito en un junco",
    "author": "Irene Vallejo",
    "description": "Un recorrido cálido por la historia del libro y las personas que lo protegieron a lo largo de los siglos.",
    "coverUrl": "",
    "linkedEpisodeId": 1
  },
  {
    "id": 2,
    "tag": "Episodio 03",
    "year": "1982",
    "title": "El libro del desasosiego",
    "author": "Fernando Pessoa",
    "description": "Fragmentos íntimos para leer despacio en tardes lluviosas y hacer las paces con la incertidumbre.",
    "coverUrl": "",
    "linkedEpisodeId": 2
  }
];

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// Estado activo en memoria (permite restaurar valores desde snapshot externo)
let siteConfig = deepClone(defaultSiteConfig);
let themeConfig = deepClone(defaultThemeConfig);
let episodes = deepClone(defaultEpisodes);
let bookshelf = deepClone(defaultBookshelf);

if (window.__CAPITULO_CERO_SNAPSHOT__) {
  const snap = window.__CAPITULO_CERO_SNAPSHOT__;
  if (snap.siteConfig) siteConfig = { ...siteConfig, ...snap.siteConfig };
  if (snap.themeConfig) themeConfig = { ...themeConfig, ...snap.themeConfig };
  if (Array.isArray(snap.episodes) && snap.episodes.length) episodes = snap.episodes;
  if (Array.isArray(snap.bookshelf)) bookshelf = snap.bookshelf;
}
