# Capítulo Cero — Proyecto Modular

Estructura limpia y escalable separada en HTML, CSS y módulos JavaScript sin necesidad de bundler ni dependencias npm.

## Estructura de carpetas

```text
capitulo-cero/
├── index.html              # Estructura semántica y enlaces a CSS/JS
├── css/
│   └── styles.css          # Variables de color, diseño de estudio y utilidades UI
├── js/
│   ├── tailwind-config.js  # Tema Tailwind (colores y tipografías)
│   ├── data.js             # Configuración, tema, episodios y libros
│   ├── state.js            # Estado global de reproductor y paneles
│   ├── utils.js            # Funciones utilitarias y notificaciones
│   ├── audio.js            # Motor de audio ambiental, MP3/WAV y barra de progreso
│   ├── render.js           # Renderizado de blog, estantería, modales y drawer
│   ├── admin.js            # Panel de administrador visual y CRUD
│   ├── exporter.js         # Respaldo JSON, HTML portable y explorador
│   └── main.js             # Inicialización y event listeners
└── README.md
```

## Cómo ejecutarlo localmente

- Opción rápida: haz doble clic en `index.html` (funciona directo sin servidor gracias al orden de scripts clásicos).
- Opción recomendada para desarrollo: abre la carpeta en **VS Code** y usa la extensión **Live Server**.

## Cómo editar y escalar

- Los controles de edición están ocultos para los visitantes. Para desbloquear el **Panel de Administrador**, pulsa `Ctrl+Shift+E` (`Cmd+Shift+E` en Mac), haz 5 clics en el logotipo o en el `0` del pie de página, o abre `index.html?admin`.
- Para agregar episodios, libros o cambiar textos sin código: abre el **Panel de Administrador** y guarda los cambios en `js/data.js` o descarga un respaldo JSON.
- Para personalizar colores base o efectos visuales: edita `css/styles.css`.
- Para agregar tus archivos MP3/WAV propios, crea una carpeta `assets/audio/` y apunta `audioUrl` a `"assets/audio/ep01.mp3"` en `js/data.js`.

## Publicación

Sube esta carpeta completa a **Netlify**, **Vercel**, **GitHub Pages** o cualquier hosting estático.
