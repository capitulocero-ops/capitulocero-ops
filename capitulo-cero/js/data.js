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
  "footerTagline": "— Libros reales y pausas necesarias."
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
    "title": "El arte de volver a la página uno sin sentir que perdiste el tiempo",
    "shortLabel": "Ep. 01 · El arte de volver a la página uno",
    "book": "Cartas a un joven poeta — Rainer Maria Rilke",
    "audioUrl": "",
    "audioName": "",
    "coverUrl": "",
    "excerpt": "Cerrar un ciclo a la mitad no es un fracaso editorial. Conversamos sobre cómo habitar la incertidumbre y qué libros nos acompañan cuando toca empezar otra vez.",
    "quote": "“Nadie empieza realmente desde cero: empezamos desde la experiencia de haber leído ya otros capítulos.”",
    "timestamps": [
      {
        "timeSec": 75,
        "label": "01:15 · El miedo a la página en blanco"
      },
      {
        "timeSec": 252,
        "label": "04:12 · Por qué pausar también es avanzar"
      },
      {
        "timeSec": 890,
        "label": "14:50 · Lectura comentada de Rilke"
      },
      {
        "timeSec": 1410,
        "label": "23:30 · Tres preguntas para cerrar el año"
      }
    ],
    "paragraphs": [
      "Hay una idea silenciosa que nos persigue cada vez que decidimos cambiar de dirección: la sospecha de que todo lo caminado antes quedó invalidado. Como si la vida funcionara igual que un borrador que se arruga y se tira al cesto para empezar en una hoja limpia.",
      "Sin embargo, en los libros reales —esos que tienen esquinas dobladas, subrayados a lápiz y manchas de café— cada página anterior sostiene físicamente la página que estás leyendo hoy. No podrías sostener el capítulo cinco sin el peso acumulado de los cuatro primeros.",
      "En este episodio inauguramos Capítulo Cero hablando de esas transiciones íntimas que no hacen ruido hacia afuera, pero que por dentro lo reordenan todo: dejar un proyecto que ya no te representa, mudarte de ciudad o simplemente concederte el permiso de cambiar de opinión.",
      "Volvimos a las cartas que Rainer Maria Rilke escribió entre 1903 y 1908, donde insiste en la paciencia como una forma activa de inteligencia: vivir las preguntas hoy, sin forzar respuestas prematuras, hasta que un día casi sin advertirlo entremos en la respuesta."
    ],
    "comments": [
      {
        "author": "Valeria M.",
        "text": "Justo necesitaba escuchar esto hoy antes de tomar una decisión importante. Gracias por la calma."
      },
      {
        "author": "Diego R.",
        "text": "El fragmento de Rilke en el minuto 14:50 me acompañó todo el camino a casa."
      }
    ]
  },
  {
    "id": 1,
    "number": "Ep. 02",
    "category": "Pausas necesarias",
    "date": "11 Dic, 2026",
    "readTime": "5 min de lectura",
    "durationSec": 2058,
    "initialSec": 0,
    "title": "Leer despacio en una época que confunde velocidad con profundidad",
    "shortLabel": "Ep. 02 · Leer despacio en una época acelerada",
    "book": "El aroma del tiempo — Byung-Chul Han",
    "audioUrl": "",
    "audioName": "",
    "coverUrl": "",
    "excerpt": "Cuando todo se consume en treinta segundos, sentarse una hora con un libro de papel se convierte en un pequeño acto de resistencia cotidiana.",
    "quote": "“La demora no es pérdida de tiempo; es el único espacio donde algo puede echar raíces.”",
    "timestamps": [
      {
        "timeSec": 110,
        "label": "01:50 · La fatiga de la pantalla infinita"
      },
      {
        "timeSec": 640,
        "label": "10:40 · El ritual del subrayado a lápiz"
      },
      {
        "timeSec": 1320,
        "label": "22:00 · Byung-Chul Han y la contemplación"
      }
    ],
    "paragraphs": [
      "Nos hemos acostumbrado a medir nuestros días por la cantidad de pendientes tachados antes de dormir. Incluso la lectura corre el riesgo de convertirse en una competencia de cifras anuales: cuántos libros terminaste este mes, cuántos resúmenes escuchaste al doble de velocidad.",
      "Pero hay libros que se niegan a ser acelerados. Si los lees con prisa, simplemente se cierran por dentro. Piden una silla cómoda, un teléfono en otra habitación y la disposición de releer un mismo párrafo tres veces hasta que su música interna haga eco.",
      "En este segundo encuentro exploramos cómo construir pequeñas islas de silencio diario: veinte minutos sin notificaciones, una taza caliente y una conversación honesta con un autor que se tomó años para elegir cada palabra."
    ],
    "comments": [
      {
        "author": "Sofía L.",
        "text": "Volví a leer con lápiz en mano después de escuchar este episodio. Qué diferencia."
      }
    ]
  },
  {
    "id": 2,
    "number": "Ep. 03",
    "category": "Libros reales",
    "date": "04 Dic, 2026",
    "readTime": "7 min de lectura",
    "durationSec": 1370,
    "initialSec": 0,
    "title": "Tres libros para acompañar una despedida sin amargura",
    "shortLabel": "Ep. 03 · Tres libros para acompañar una despedida",
    "book": "La insoportable levedad del ser — Milan Kundera",
    "audioUrl": "",
    "audioName": "",
    "coverUrl": "",
    "excerpt": "A veces terminar un capítulo exige gratitud más que nostalgia. Repasamos tres novelas que iluminan el arte de soltar a tiempo.",
    "quote": "“Lo que ocurre una sola vez es como si no hubiera ocurrido nunca, y sin embargo ahí reside toda su belleza.”",
    "timestamps": [
      {
        "timeSec": 95,
        "label": "01:35 · Primer libro: Kundera y la levedad"
      },
      {
        "timeSec": 580,
        "label": "09:40 · Segundo libro: Natalia Ginzburg"
      },
      {
        "timeSec": 1020,
        "label": "17:00 · Tercer libro: Pedro Páramo y la memoria"
      }
    ],
    "paragraphs": [
      "No todas las despedidas nacen del conflicto; muchas nacen simplemente de haber crecido. Hay etapas, amistades y lugares que cumplieron su propósito luminoso y piden ser cerrados con delicadeza.",
      "En este capítulo abrimos tres libros de nuestra biblioteca personal que abordan el paso del tiempo sin cinismo: la mirada lúcida de Milan Kundera, la ternura doméstica de Natalia Ginzburg en 'Las pequeñas virtudes' y la memoria poética de Juan Rulfo.",
      "Conversamos sobre cómo agradecer lo vivido sin aferrarnos a que dure para siempre."
    ],
    "comments": [
      {
        "author": "Martín C.",
        "text": "Qué joya recordar 'Las pequeñas virtudes' de Ginzburg. Lo voy a releer este fin de semana."
      }
    ]
  },
  {
    "id": 3,
    "number": "Ep. 04",
    "category": "Pausas necesarias",
    "date": "27 Nov, 2026",
    "readTime": "5 min de lectura",
    "durationSec": 1865,
    "initialSec": 0,
    "title": "El silencio entre capítulos: aprender a habitar la pausa",
    "shortLabel": "Ep. 04 · El silencio entre capítulos",
    "book": "Elogio de la sombra — Jun'ichirō Tanizaki",
    "audioUrl": "",
    "audioName": "",
    "coverUrl": "",
    "excerpt": "En la música, el silencio entre notas es lo que crea el ritmo. En la vida adulta, olvidamos dejar margen en blanco entre una meta y la siguiente.",
    "quote": "“La belleza no está en el brillo constante, sino en la penumbra donde descansan los ojos.”",
    "timestamps": [
      {
        "timeSec": 140,
        "label": "02:20 · Por qué nos incomoda no hacer nada"
      },
      {
        "timeSec": 790,
        "label": "13:10 · La estética de la penumbra en Tanizaki"
      },
      {
        "timeSec": 1490,
        "label": "24:50 · Diseñar un domingo sin agenda"
      }
    ],
    "paragraphs": [
      "Cuando terminas un libro que te marcó profundamente, suele existir un instante natural en el que no puedes empezar otro de inmediato. Necesitas dejar que las imágenes decanten, que los personajes terminen de despedirse en silencio.",
      "Con nuestras propias etapas ocurre lo mismo, pero rara vez nos concedemos ese intervalo. Saltamos de un proyecto a otro, de una mudanza a otra, llenando cada hueco para no escuchar el eco.",
      "Inspirados en el clásico ensayo de Jun'ichirō Tanizaki, hablamos de recuperar el valor de la penumbra, del descanso sin culpa y de las conversaciones sin prisa."
    ],
    "comments": [
      {
        "author": "Elena G.",
        "text": "La metáfora del espacio en blanco entre capítulos se me quedó grabada."
      }
    ]
  }
];

const defaultBookshelf = [
  {
    "id": 0,
    "tag": "Episodio 01",
    "year": "1929",
    "title": "Cartas a un joven poeta",
    "author": "Rainer Maria Rilke",
    "description": "Sobre aprender a amar las preguntas sin respuesta mientras habitamos la incertidumbre de un nuevo comienzo.",
    "coverUrl": "",
    "linkedEpisodeId": 0
  },
  {
    "id": 1,
    "tag": "Episodio 02",
    "year": "2013",
    "title": "El aroma del tiempo",
    "author": "Byung-Chul Han",
    "description": "Un ensayo filosófico sobre por qué la prisa atomiza nuestra atención y cómo recuperar la contemplación.",
    "coverUrl": "",
    "linkedEpisodeId": 1
  },
  {
    "id": 2,
    "tag": "Episodio 03",
    "year": "1984",
    "title": "La insoportable levedad del ser",
    "author": "Milan Kundera",
    "description": "Decisiones irrepetibles, despedidas serenas y la belleza frágil de cada capítulo que vivimos una sola vez.",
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
