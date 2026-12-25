// -----------------------------------------------------------------------
// 7. BACKUP, STANDALONE HTML, MODULAR ZIP GENERATOR & CODE EXPLORER
// -----------------------------------------------------------------------
const FILE_DESCRIPTIONS = {
  'index.html': 'Estructura HTML semántica enlazando css/styles.css y los módulos js/*.js',
  'css/styles.css': 'Variables de color, fondo de estudio, grano analógico, scrubber y estilos del admin',
  'js/tailwind-config.js': 'Configuración de paleta (espresso/copper/cream) y fuentes en Tailwind',
  'js/data.js': 'Textos, tema, episodios y libros sincronizados con tus cambios actuales',
  'js/state.js': 'Estado centralizado de reproducción, filtros, modales y panel de administrador',
  'js/utils.js': 'Funciones puras: escape HTML, conversión de color/tiempo, avisos y portapapeles',
  'js/audio.js': 'Motor Web Audio ambiental, reproducción MP3/WAV real y barra de progreso',
  'js/render.js': 'Renderizado dinámico del blog, estantería, lector de ensayos, menú y mini-player',
  'js/admin.js': 'Panel de administrador visual, modo clic-para-editar y CRUD de contenido',
  'js/exporter.js': 'Respaldo JSON, HTML portable, generador ZIP nativo y explorador de archivos',
  'js/main.js': 'Arranque de la aplicación y vinculación de todos los eventos del DOM',
  'README.md': 'Árbol del proyecto, guía de edición local y pasos para publicar'
};

function buildCleanSnapshot() {
  const stripBlob = url => (url && String(url).startsWith('blob:')) ? '' : (url || '');
  return {
    siteConfig: {
      ...siteConfig,
      logoUrl: stripBlob(siteConfig.logoUrl),
      heroBgUrl: stripBlob(siteConfig.heroBgUrl)
    },
    themeConfig: { ...themeConfig },
    episodes: episodes.map(e => ({
      ...e,
      audioUrl: stripBlob(e.audioUrl),
      coverUrl: stripBlob(e.coverUrl)
    })),
    bookshelf: bookshelf.map(b => ({
      ...b,
      coverUrl: stripBlob(b.coverUrl)
    }))
  };
}

function triggerDownload(filename, content, mimeType) {
  const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

function exportBackupJson() {
  const snapshot = buildCleanSnapshot();
  triggerDownload('capitulo-cero-respaldo.json', JSON.stringify(snapshot, null, 2), 'application/json');
  showToast('Respaldo JSON descargado');
}

function exportStandaloneHtml() {
  closeAdminPanel();
  closeArticleModal();
  closeCodeExplorer();
  closeAdminAuthModal();
  toggleDirectEditMode(false);
  setTimeout(() => {
    const snapshot = buildCleanSnapshot();
    const serialized = JSON.stringify(snapshot).replace(/<\/script/gi, '<\\/script');
    const docClone = document.documentElement.cloneNode(true);
    const cloneBody = docClone.querySelector('body');
    if (cloneBody) {
      cloneBody.classList.remove('admin-unlocked', 'edit-mode-active');
      cloneBody.style.overflow = '';
    }
    const pinInput = docClone.querySelector('#adm-new-pin');
    if (pinInput) pinInput.setAttribute('value', '');
    const authInput = docClone.querySelector('#admin-auth-input');
    if (authInput) authInput.setAttribute('value', '');
    const oldSnap = docClone.querySelector('#saved-snapshot');
    if (oldSnap) oldSnap.remove();
    const headEl = docClone.querySelector('head');
    if (headEl) {
      const snapScript = document.createElement('script');
      snapScript.id = 'saved-snapshot';
      snapScript.textContent = `window.__CAPITULO_CERO_SNAPSHOT__ = ${serialized};`;
      headEl.appendChild(snapScript);
    }
    const html = '<!DOCTYPE html>\n' + docClone.outerHTML;
    triggerDownload('index.html', html, 'text/html;charset=utf-8');
    showToast('HTML actualizado descargado (editor oculto para el público)');
  }, 320);
}

// --- Modular Separated Code Builders ---
function dedentCode(raw) {
  const lines = raw.replace(/^\n/, '').replace(/\s+$/, '').split('\n');
  const nonEmpty = lines.filter(l => l.trim().length > 0);
  const minIndent = nonEmpty.reduce((min, l) => {
    const match = l.match(/^(\s*)/);
    return Math.min(min, match ? match[1].length : 0);
  }, Infinity);
  if (!isFinite(minIndent) || minIndent === 0) return lines.join('\n') + '\n';
  return lines.map(l => l.slice(minIndent)).join('\n') + '\n';
}

function buildDataJsFile() {
  const snap = buildCleanSnapshot();
  return [
    '// ===========================================================================',
    '// Capítulo Cero — Configuración, tema, episodios y estantería',
    '// Archivo sincronizado con las ediciones actuales de tu blog.',
    '// ===========================================================================',
    '',
    `const defaultSiteConfig = ${JSON.stringify(snap.siteConfig, null, 2)};`,
    '',
    `const defaultThemeConfig = ${JSON.stringify(snap.themeConfig, null, 2)};`,
    '',
    `const defaultEpisodes = ${JSON.stringify(snap.episodes, null, 2)};`,
    '',
    `const defaultBookshelf = ${JSON.stringify(snap.bookshelf, null, 2)};`,
    '',
    'function deepClone(obj) {',
    '  return JSON.parse(JSON.stringify(obj));',
    '}',
    '',
    '// Estado activo en memoria (permite restaurar valores desde snapshot externo)',
    'let siteConfig = deepClone(defaultSiteConfig);',
    'let themeConfig = deepClone(defaultThemeConfig);',
    'let episodes = deepClone(defaultEpisodes);',
    'let bookshelf = deepClone(defaultBookshelf);',
    '',
    'if (window.__CAPITULO_CERO_SNAPSHOT__) {',
    '  const snap = window.__CAPITULO_CERO_SNAPSHOT__;',
    '  if (snap.siteConfig) siteConfig = { ...siteConfig, ...snap.siteConfig };',
    '  if (snap.themeConfig) themeConfig = { ...themeConfig, ...snap.themeConfig };',
    '  if (Array.isArray(snap.episodes) && snap.episodes.length) episodes = snap.episodes;',
    '  if (Array.isArray(snap.bookshelf)) bookshelf = snap.bookshelf;',
    '}',
    ''
  ].join('\n');
}

function buildReadmeMd() {
  return [
    `# ${siteConfig.brandName} — Proyecto Modular`,
    '',
    'Estructura limpia y escalable separada en HTML, CSS y módulos JavaScript sin necesidad de bundler ni dependencias npm.',
    '',
    '## Estructura de carpetas',
    '',
    '```text',
    'capitulo-cero/',
    '├── index.html              # Estructura semántica y enlaces a CSS/JS',
    '├── css/',
    '│   └── styles.css          # Variables de color, diseño de estudio y utilidades UI',
    '├── js/',
    '│   ├── tailwind-config.js  # Tema Tailwind (colores y tipografías)',
    '│   ├── data.js             # Configuración, tema, episodios y libros',
    '│   ├── state.js            # Estado global de reproductor y paneles',
    '│   ├── utils.js            # Funciones utilitarias y notificaciones',
    '│   ├── audio.js            # Motor de audio ambiental, MP3/WAV y barra de progreso',
    '│   ├── render.js           # Renderizado de blog, estantería, modales y drawer',
    '│   ├── admin.js            # Panel de administrador visual y CRUD',
    '│   ├── exporter.js         # Respaldo JSON, HTML portable y explorador',
    '│   └── main.js             # Inicialización y event listeners',
    '└── README.md',
    '```',
    '',
    '## Cómo ejecutarlo localmente',
    '',
    '- Opción rápida: haz doble clic en `index.html` (funciona directo sin servidor gracias al orden de scripts clásicos).',
    '- Opción recomendada para desarrollo: abre la carpeta en **VS Code** y usa la extensión **Live Server**.',
    '',
    '## Cómo editar y escalar',
    '',
    '- Los controles de edición están ocultos para los visitantes. Para desbloquear el **Panel de Administrador**, pulsa `Ctrl+Shift+E` (`Cmd+Shift+E` en Mac), haz 5 clics en el logotipo o en el `0` del pie de página, o abre `index.html?admin`.',
    '- Para agregar episodios, libros o cambiar textos sin código: abre el **Panel de Administrador** y guarda los cambios en `js/data.js` o descarga un respaldo JSON.',
    '- Para personalizar colores base o efectos visuales: edita `css/styles.css`.',
    '- Para agregar tus archivos MP3/WAV propios, crea una carpeta `assets/audio/` y apunta `audioUrl` a `"assets/audio/ep01.mp3"` en `js/data.js`.',
    '',
    '## Publicación',
    '',
    'Sube esta carpeta completa a **Netlify**, **Vercel**, **GitHub Pages** o cualquier hosting estático.',
    ''
  ].join('\n');
}

function buildCleanIndexHtml() {
  const clone = document.documentElement.cloneNode(true);

  // Clean transient runtime states & overlays so exported index.html starts fresh
  const body = clone.querySelector('body');
  if (body) {
    body.classList.remove('edit-mode-active', 'admin-unlocked');
    body.style.overflow = '';
  }
  const pinInput = clone.querySelector('#adm-new-pin');
  if (pinInput) pinInput.setAttribute('value', '');
  const authInput = clone.querySelector('#admin-auth-input');
  if (authInput) authInput.setAttribute('value', '');
  const authErr = clone.querySelector('#admin-auth-error');
  if (authErr) authErr.classList.add('hidden');

  ['#admin-panel', '#nav-drawer'].forEach(sel => {
    const el = clone.querySelector(sel);
    if (el) el.classList.add('translate-x-full');
  });

  ['#admin-panel-backdrop', '#nav-drawer-backdrop'].forEach(sel => {
    const el = clone.querySelector(sel);
    if (el) {
      el.classList.add('hidden', 'opacity-0');
      el.style.pointerEvents = '';
    }
  });

  ['#article-modal', '#code-explorer-modal', '#admin-auth-modal'].forEach(sel => {
    const el = clone.querySelector(sel);
    if (el) {
      el.classList.add('hidden');
      el.classList.remove('flex');
    }
  });

  const directBanner = clone.querySelector('#direct-edit-banner');
  if (directBanner) {
    directBanner.classList.add('hidden');
    directBanner.classList.remove('flex');
  }

  const toast = clone.querySelector('#toast-banner');
  if (toast) {
    toast.classList.add('-translate-y-20', 'opacity-0');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }

  // Clear dynamically populated containers (js/main.js renders them fresh on load)
  [
    '#category-filters',
    '#featured-article-container',
    '#blog-grid',
    '#bookshelf-grid',
    '#adm-episodes-list',
    '#adm-books-list',
    '#explorer-file-list',
    '#explorer-code-view'
  ].forEach(sel => {
    const el = clone.querySelector(sel);
    if (el) el.innerHTML = '';
  });

  // Replace inline style block with external css/styles.css link
  const styleEl = clone.querySelector('#app-styles');
  if (styleEl) {
    const link = document.createElement('link');
    link.setAttribute('rel', 'stylesheet');
    link.setAttribute('href', 'css/styles.css');
    styleEl.replaceWith(link);
  }

  // Replace inline module scripts with external <script src="..."> tags in load order
  clone.querySelectorAll('script[data-export-path]').forEach(scriptEl => {
    const path = scriptEl.getAttribute('data-export-path');
    const extScript = document.createElement('script');
    extScript.setAttribute('src', path);
    scriptEl.replaceWith(extScript);
  });

  return '<!DOCTYPE html>\n' + clone.outerHTML + '\n';
}

function buildModularFiles() {
  const styleEl = document.getElementById('app-styles');
  if (!styleEl) {
    showToast('Ya estás en la versión modular; edita los archivos en tus carpetas.');
    return [];
  }

  const files = [
    { path: 'index.html', content: buildCleanIndexHtml() },
    { path: 'css/styles.css', content: dedentCode(styleEl.textContent || '') }
  ];

  document.querySelectorAll('script[data-export-path]').forEach(scriptEl => {
    const path = scriptEl.getAttribute('data-export-path');
    const content = path === 'js/data.js'
      ? buildDataJsFile()
      : dedentCode(scriptEl.textContent || '');
    files.push({ path, content });
  });

  files.push({ path: 'README.md', content: buildReadmeMd() });
  return files;
}

// --- Pure-JS Standard ZIP (STORE / Method 0 + IEEE CRC-32) ---
function crc32(bytes) {
  if (!crc32.table) {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c >>> 0;
    }
    crc32.table = table;
  }
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = crc32.table[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildZipBlob(files, rootFolder = 'capitulo-cero') {
  const encoder = new TextEncoder();
  const now = new Date();
  const dosTime = ((now.getHours() & 0x1f) << 11) | ((now.getMinutes() & 0x3f) << 5) | ((now.getSeconds() >> 1) & 0x1f);
  const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) | (((now.getMonth() + 1) & 0x0f) << 5) | (now.getDate() & 0x1f);

  const localParts = [];
  const centralParts = [];
  let offset = 0;

  files.forEach(file => {
    const nameBytes = encoder.encode(`${rootFolder}/${file.path}`);
    const dataBytes = encoder.encode(file.content);
    const crc = crc32(dataBytes);

    // Local file header (30 bytes + filename)
    const lh = new ArrayBuffer(30);
    const lv = new DataView(lh);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true);      // STORE (uncompressed)
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);

    localParts.push(new Uint8Array(lh), nameBytes, dataBytes);

    // Central directory header (46 bytes + filename)
    const ch = new ArrayBuffer(46);
    const cv = new DataView(ch);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);

    centralParts.push(new Uint8Array(ch), nameBytes);
    offset += 30 + nameBytes.length + dataBytes.length;
  });

  const centralSize = centralParts.reduce((sum, part) => sum + part.byteLength, 0);

  // End of central directory record (22 bytes)
  const eocd = new ArrayBuffer(22);
  const ev = new DataView(eocd);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, new Uint8Array(eocd)], { type: 'application/zip' });
}

function downloadModularZip() {
  const files = buildModularFiles();
  if (!files.length) return;
  const zipBlob = buildZipBlob(files, 'capitulo-cero');
  triggerDownload('capitulo-cero-proyecto.zip', zipBlob, 'application/zip');
  showToast(`Proyecto modular descargado (${files.length} archivos en .zip)`);
}

// --- Modular Code Explorer Modal ---
function openCodeExplorer() {
  if (!isAdminUnlocked) {
    openAdminAuthModal(() => openCodeExplorer());
    return;
  }
  closeAdminPanel();
  cachedModularFiles = buildModularFiles();
  if (!cachedModularFiles.length) return;

  activeExplorerFilePath = cachedModularFiles[0].path;
  renderExplorerSidebar();
  selectExplorerFile(activeExplorerFilePath);

  const modal = document.getElementById('code-explorer-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeCodeExplorer() {
  const modal = document.getElementById('code-explorer-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

function renderExplorerSidebar() {
  const list = document.getElementById('explorer-file-list');
  const encoder = new TextEncoder();
  list.innerHTML = cachedModularFiles.map(file => {
    const isActive = file.path === activeExplorerFilePath;
    const sizeLabel = formatBytes(encoder.encode(file.content).byteLength);
    const extColor = file.path.endsWith('.css')
      ? 'text-sky-300'
      : file.path.endsWith('.js')
        ? 'text-amber-300'
        : file.path.endsWith('.md')
          ? 'text-emerald-300'
          : 'text-copper-400';

    return `
      <button
        type="button"
        onclick="selectExplorerFile('${escapeHtml(file.path)}')"
        class="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition-colors ${isActive ? 'bg-copper-500/20 border border-copper-500/40 text-cream-50' : 'text-cream-300 hover:bg-white/5 border border-transparent'}"
      >
        <span class="text-xs font-mono truncate">
          <span class="${extColor}">●</span> ${escapeHtml(file.path)}
        </span>
        <span class="text-[10px] text-cream-400 tabular-nums flex-shrink-0">${sizeLabel}</span>
      </button>
    `;
  }).join('');
}

function selectExplorerFile(filePath) {
  const file = cachedModularFiles.find(f => f.path === filePath);
  if (!file) return;
  activeExplorerFilePath = filePath;
  document.getElementById('explorer-active-path').textContent = file.path;
  document.getElementById('explorer-active-desc').textContent = FILE_DESCRIPTIONS[file.path] || 'Archivo del proyecto';
  document.getElementById('explorer-code-view').textContent = file.content;
  renderExplorerSidebar();
}

function copyActiveExplorerFile() {
  const file = cachedModularFiles.find(f => f.path === activeExplorerFilePath);
  if (!file) return;
  copyTextToClipboard(
    file.content,
    `Código de ${file.path} copiado al portapapeles`,
    'No se pudo copiar; usa "Descargar archivo"'
  );
}

function downloadActiveExplorerFile() {
  const file = cachedModularFiles.find(f => f.path === activeExplorerFilePath);
  if (!file) return;
  const filename = file.path.split('/').pop();
  const mime = file.path.endsWith('.css')
    ? 'text/css;charset=utf-8'
    : file.path.endsWith('.js')
      ? 'text/javascript;charset=utf-8'
      : file.path.endsWith('.md')
        ? 'text/markdown;charset=utf-8'
        : 'text/html;charset=utf-8';
  triggerDownload(filename, file.content, mime);
  showToast(`Archivo ${filename} descargado`);
}
