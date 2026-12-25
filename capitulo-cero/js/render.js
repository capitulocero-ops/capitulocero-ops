// -----------------------------------------------------------------------
// 5. THEME, SITE TEXT, BLOG GRID, BOOKSHELF, MODAL & DRAWER RENDERERS
// -----------------------------------------------------------------------
function applyTheme() {
  const root = document.documentElement;
  const acc = hexToRgb(themeConfig.accentHex);
  const bg = hexToRgb(themeConfig.bgHex);
  const txt = hexToRgb(themeConfig.textHex);

  root.style.setProperty('--c-copper-400', rgbToTriplet(shadeRgb(acc, 0.16)));
  root.style.setProperty('--c-copper-500', rgbToTriplet(acc));
  root.style.setProperty('--c-copper-600', rgbToTriplet(shadeRgb(acc, -0.14)));
  root.style.setProperty('--c-copper-700', rgbToTriplet(shadeRgb(acc, -0.32)));

  root.style.setProperty('--bg-main', themeConfig.bgHex);
  root.style.setProperty('--c-espresso-950', rgbToTriplet(shadeRgb(bg, -0.22)));
  root.style.setProperty('--c-espresso-900', rgbToTriplet(bg));
  root.style.setProperty('--c-espresso-850', rgbToTriplet(shadeRgb(bg, 0.05)));
  root.style.setProperty('--c-espresso-800', rgbToTriplet(shadeRgb(bg, 0.09)));
  root.style.setProperty('--c-espresso-700', rgbToTriplet(shadeRgb(bg, 0.16)));

  root.style.setProperty('--c-cream-50', rgbToTriplet(shadeRgb(txt, 0.35)));
  root.style.setProperty('--c-cream-100', rgbToTriplet(txt));
  root.style.setProperty('--c-cream-200', rgbToTriplet(shadeRgb(txt, -0.1)));
  root.style.setProperty('--c-cream-300', rgbToTriplet(shadeRgb(txt, -0.24)));
  root.style.setProperty('--c-cream-400', rgbToTriplet(shadeRgb(txt, -0.38)));

  // Update SVG brand logo & PODCAST outline colors
  ['brand-logo-outer-path', 'brand-logo-leaves'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('fill', themeConfig.accentHex);
  });
  ['brand-logo-page-left', 'brand-logo-page-right'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('stroke', themeConfig.accentHex);
  });
  const outlineGroup = document.getElementById('svg-copper-outline-group');
  if (outlineGroup) outlineGroup.setAttribute('stroke', themeConfig.accentHex);
  const solidGroup = document.getElementById('svg-solid-fill-group');
  if (solidGroup) solidGroup.setAttribute('fill', themeConfig.textHex);

  if (isLiked) {
    const heartIcon = document.getElementById('hero-heart-icon');
    if (heartIcon) {
      heartIcon.setAttribute('fill', themeConfig.accentHex);
      heartIcon.setAttribute('stroke', themeConfig.accentHex);
    }
  }

  // Sync theme inputs if present
  const ai = document.getElementById('adm-theme-accent');
  const bi = document.getElementById('adm-theme-bg');
  const ti = document.getElementById('adm-theme-text');
  if (ai) ai.value = themeConfig.accentHex;
  if (bi) bi.value = themeConfig.bgHex;
  if (ti) ti.value = themeConfig.textHex;
}

function applySiteConfig() {
  // Logo (custom image vs original SVG emblem)
  const logoImg = document.getElementById('brand-logo-img');
  const logoSvg = document.getElementById('brand-logo-svg');
  if (siteConfig.logoUrl) {
    logoImg.src = siteConfig.logoUrl;
    logoImg.classList.remove('hidden');
    logoSvg.classList.add('hidden');
  } else {
    logoImg.classList.add('hidden');
    logoSvg.classList.remove('hidden');
  }

  // Custom Hero Background Image
  document.documentElement.style.setProperty(
    '--hero-bg-image',
    siteConfig.heroBgUrl ? `url("${siteConfig.heroBgUrl.replace(/"/g, '\\"')}")` : 'none'
  );

  // Hero text & SVG wordmark
  document.getElementById('brand-logo-name').textContent = siteConfig.brandName;
  document.getElementById('hero-eyebrow').textContent = siteConfig.heroEyebrow;
  document.getElementById('svg-outline-line1').textContent = siteConfig.heroWord1.toUpperCase();
  document.getElementById('svg-fill-line1').textContent = siteConfig.heroWord1.toUpperCase();
  document.getElementById('svg-outline-line2').textContent = siteConfig.heroWord2.toUpperCase();
  document.getElementById('svg-fill-line2').textContent = siteConfig.heroWord2.toUpperCase();
  document.getElementById('svg-mic-group').style.display = siteConfig.heroShowMic ? '' : 'none';
  document.getElementById('hero-description').textContent = siteConfig.heroDescription;
  document.getElementById('hero-scroll-label').textContent = siteConfig.heroScrollLabel;
  document.title = `${siteConfig.brandName} — Podcast & Blog Literario`;

  // Drawer texts
  document.getElementById('drawer-brand-name').textContent = siteConfig.brandName;
  document.getElementById('drawer-quote').textContent = siteConfig.drawerQuote;
  document.getElementById('drawer-season').textContent = siteConfig.drawerSeason;

  // Blog Header
  document.getElementById('blog-eyebrow').textContent = siteConfig.blogEyebrow;
  document.getElementById('blog-title-prefix').textContent = siteConfig.blogTitlePrefix;
  document.getElementById('blog-title-accent').textContent = siteConfig.blogTitleAccent;
  document.getElementById('blog-description').textContent = siteConfig.blogDescription;

  // Bookshelf Header
  document.getElementById('bookshelf-eyebrow').textContent = siteConfig.bookshelfEyebrow;
  document.getElementById('bookshelf-title').textContent = siteConfig.bookshelfTitle;
  document.getElementById('bookshelf-description').textContent = siteConfig.bookshelfDescription;

  // Newsletter
  document.getElementById('newsletter-eyebrow').textContent = siteConfig.newsletterEyebrow;
  document.getElementById('newsletter-title').textContent = siteConfig.newsletterTitle;
  document.getElementById('newsletter-description').textContent = siteConfig.newsletterDescription;
  document.getElementById('newsletter-submit-btn').textContent = siteConfig.newsletterBtnText;

  // Footer
  document.getElementById('footer-brand-name').textContent = siteConfig.brandName;
  document.getElementById('footer-tagline').textContent = siteConfig.footerTagline;

  renderCategoryFilters();
  renderFeaturedArticle();
  renderBlogGrid();
  renderBookshelf();
}

function renderCategoryFilters() {
  const container = document.getElementById('category-filters');
  const allCats = ['all', ...siteConfig.categories];
  if (!allCats.includes(activeCategory)) activeCategory = 'all';

  container.innerHTML = allCats.map(cat => {
    const isActive = cat === activeCategory;
    const label = cat === 'all' ? 'Todos' : cat;
    const classes = isActive
      ? 'bg-copper-500 text-espresso-950'
      : 'bg-espresso-850 text-cream-200 border border-white/10 hover:border-copper-500/50';
    return `<button type="button" data-category="${escapeHtml(cat)}" class="filter-pill px-3.5 py-1.5 rounded-full text-xs font-medium ${classes} transition-all">${escapeHtml(label)}</button>`;
  }).join('');

  container.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      if (isDirectEditMode) return;
      activeCategory = btn.getAttribute('data-category');
      renderCategoryFilters();
      renderBlogGrid();
    });
  });
}

function renderFeaturedArticle() {
  const container = document.getElementById('featured-article-container');
  const ep = episodes.find(item => item.id === siteConfig.featuredEpisodeId) || episodes[0];
  if (!ep) {
    container.innerHTML = `<p class="text-sm text-cream-400">No hay episodios aún. Crea uno desde el Panel de Administrador.</p>`;
    return;
  }

  const coverHtml = ep.coverUrl
    ? `<img src="${escapeHtml(ep.coverUrl)}" alt="${escapeHtml(ep.title)}" class="w-full h-56 sm:h-64 object-cover rounded-xl mb-6 border border-white/10" onerror="this.style.display='none'" />`
    : '';

  container.innerHTML = `
    <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-copper-500/[0.06] blur-3xl pointer-events-none"></div>
    ${coverHtml}
    <div class="flex flex-wrap items-center gap-3 text-xs text-cream-300 mb-4">
      <span class="px-2.5 py-1 rounded-full bg-copper-500/15 text-copper-400 border border-copper-500/30 font-medium">
        Capítulo Destacado · ${escapeHtml(ep.number)}
      </span>
      <span>${escapeHtml(ep.date)}</span>
      <span>•</span>
      <span>${escapeHtml(ep.readTime)}</span>
      <span>•</span>
      <span class="text-cream-200">Audio: ${formatTime(ep.durationSec)}${ep.audioUrl ? ' · MP3' : ''}</span>
    </div>

    <h3 class="font-serif text-2xl sm:text-3xl md:text-[34px] text-cream-50 leading-snug max-w-3xl">
      ${escapeHtml(ep.title)}
    </h3>

    <p class="text-cream-200/90 text-sm sm:text-base leading-relaxed mt-4 max-w-3xl">
      ${escapeHtml(ep.excerpt)}
    </p>

    <blockquote class="my-6 pl-4 sm:pl-5 border-l-2 border-copper-500 font-serif italic text-cream-100 text-base sm:text-lg max-w-2xl">
      ${escapeHtml(ep.quote)}
    </blockquote>

    <div class="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.07]">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-full bg-copper-500/20 border border-copper-500/40 flex items-center justify-center font-serif text-copper-400 font-semibold text-sm">
          0
        </div>
        <div>
          <p class="text-xs font-medium text-cream-100">Libro recomendado del episodio</p>
          <p class="text-xs text-cream-400 italic">${escapeHtml(ep.book || 'Sin libro asignado')}</p>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <button
          type="button"
          onclick="selectEpisodeAndPlay(${ep.id}, null, true)"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-espresso-800 hover:bg-espresso-700 border border-copper-500/40 text-cream-100 text-xs sm:text-sm font-medium transition-all"
        >
          <svg class="w-4 h-4 text-copper-400" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20" /></svg>
          <span>Escuchar ${escapeHtml(ep.number)}</span>
        </button>
        <button
          type="button"
          onclick="openArticleModal(${ep.id})"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-copper-500 hover:bg-copper-400 text-espresso-950 text-xs sm:text-sm font-semibold transition-all shadow-md"
        >
          <span>Leer ensayo completo</span>
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </button>
      </div>
    </div>
  `;
}

function renderBlogGrid() {
  const grid = document.getElementById('blog-grid');
  const filtered = activeCategory === 'all'
    ? episodes
    : episodes.filter(ep => ep.category === activeCategory);

  if (!filtered.length) {
    grid.innerHTML = `<div class="md:col-span-2 text-center py-12 text-sm text-cream-400 rounded-2xl border border-dashed border-white/10">No hay entradas en esta categoría todavía.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(ep => `
    <article class="group rounded-2xl bg-espresso-900 border border-white/[0.08] hover:border-copper-500/45 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 shadow-lg">
      ${ep.coverUrl ? `<img src="${escapeHtml(ep.coverUrl)}" alt="${escapeHtml(ep.title)}" class="w-full h-44 object-cover border-b border-white/[0.07]" onerror="this.style.display='none'" />` : ''}
      <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 text-xs text-cream-400 mb-3">
            <span class="px-2.5 py-0.5 rounded-full bg-white/[0.04] text-copper-400 border border-copper-500/25 font-medium">
              ${escapeHtml(ep.number)} · ${escapeHtml(ep.category)}
            </span>
            <span>${escapeHtml(ep.date)}</span>
          </div>

          <h3
            onclick="openArticleModal(${ep.id})"
            class="cursor-pointer font-serif text-xl sm:text-2xl text-cream-50 group-hover:text-copper-400 transition-colors leading-snug"
          >
            ${escapeHtml(ep.title)}
          </h3>

          <p class="text-cream-300/90 text-xs sm:text-sm leading-relaxed mt-3">
            ${escapeHtml(ep.excerpt)}
          </p>
        </div>

        <div class="mt-6 pt-4 border-t border-white/[0.07]">
          <p class="text-[11px] text-cream-400 italic mb-4">
            Libro: <span class="text-cream-200">${escapeHtml(ep.book || '—')}</span>
          </p>

          <div class="flex items-center justify-between gap-3">
            <button
              type="button"
              onclick="selectEpisodeAndPlay(${ep.id}, null, true)"
              class="inline-flex items-center gap-1.5 text-xs font-medium text-copper-400 hover:text-copper-300 transition-colors"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20" /></svg>
              <span>Escuchar (${formatTime(ep.durationSec)})${ep.audioUrl ? ' · MP3' : ''}</span>
            </button>

            <button
              type="button"
              onclick="openArticleModal(${ep.id})"
              class="inline-flex items-center gap-1 text-xs font-medium text-cream-100 hover:text-copper-400 transition-colors"
            >
              <span>Leer notas</span>
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  `).join('');
}

function renderBookshelf() {
  const grid = document.getElementById('bookshelf-grid');
  if (!bookshelf.length) {
    grid.innerHTML = `<div class="sm:col-span-3 text-center py-8 text-xs text-cream-400 rounded-xl border border-dashed border-white/10">Añade libros desde la pestaña Estantería del Panel de Administrador.</div>`;
    return;
  }

  grid.innerHTML = bookshelf.map(book => `
    <div onclick="openArticleModal(${book.linkedEpisodeId})" class="cursor-pointer group rounded-xl bg-espresso-900 border border-white/[0.07] hover:border-copper-500/40 p-5 transition-all flex flex-col justify-between">
      <div>
        ${book.coverUrl ? `<img src="${escapeHtml(book.coverUrl)}" alt="${escapeHtml(book.title)}" class="w-full h-36 object-cover rounded-lg mb-3 border border-white/10" onerror="this.style.display='none'" />` : ''}
        <div class="flex items-start justify-between">
          <span class="text-[11px] uppercase tracking-widest text-copper-400">${escapeHtml(book.tag)}</span>
          <span class="text-xs text-cream-400">${escapeHtml(book.year)}</span>
        </div>
        <h4 class="font-serif text-lg text-cream-50 group-hover:text-copper-400 transition-colors mt-2">${escapeHtml(book.title)}</h4>
        <p class="text-xs text-cream-400 mt-0.5">${escapeHtml(book.author)}</p>
        <p class="text-xs text-cream-300/80 mt-3 leading-relaxed">${escapeHtml(book.description)}</p>
      </div>
    </div>
  `).join('');
}

function openArticleModal(episodeId) {
  currentModalEpisodeId = episodeId;
  const ep = episodes.find(item => item.id === episodeId) || episodes[0];
  if (!ep) return;

  document.getElementById('modal-ep-badge').textContent = ep.number;
  document.getElementById('modal-category').textContent = ep.category;
  document.getElementById('modal-meta').textContent = `${ep.date} · ${ep.readTime} · Duración audio: ${formatTime(ep.durationSec)}`;
  document.getElementById('modal-title').textContent = ep.title;

  // Render interactive audio timestamps
  const tsContainer = document.getElementById('modal-timestamps');
  tsContainer.innerHTML = ep.timestamps.length
    ? ep.timestamps.map(ts => `
      <button
        type="button"
        onclick="selectEpisodeAndPlay(${ep.id}, ${ts.timeSec}, true)"
        class="px-3 py-1.5 rounded-full bg-espresso-850 hover:bg-copper-500 hover:text-espresso-950 border border-white/10 text-xs text-cream-200 transition-colors"
      >
        ▶ ${escapeHtml(ts.label)}
      </button>
    `).join('')
    : `<span class="text-xs text-cream-400">Sin marcadores asignados aún.</span>`;

  // Render essay paragraphs + optional cover + pull quote
  const bodyContainer = document.getElementById('modal-body');
  bodyContainer.innerHTML = `
    ${ep.coverUrl ? `<img src="${escapeHtml(ep.coverUrl)}" alt="${escapeHtml(ep.title)}" class="w-full max-h-72 object-cover rounded-xl border border-white/10" onerror="this.style.display='none'" />` : ''}
    ${ep.quote ? `<blockquote class="p-4 sm:p-5 rounded-xl bg-espresso-950/70 border-l-2 border-copper-500 font-serif italic text-cream-100 text-lg">${escapeHtml(ep.quote)}</blockquote>` : ''}
    ${ep.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
    ${ep.book ? `<div class="p-4 rounded-xl bg-copper-500/10 border border-copper-500/25 text-sm text-cream-100"><span class="font-semibold text-copper-400">Lectura central de este capítulo:</span> ${escapeHtml(ep.book)}</div>` : ''}
  `;

  document.getElementById('modal-listen-btn').onclick = () => {
    selectEpisodeAndPlay(ep.id, null, true);
  };

  renderModalComments(ep);

  const modal = document.getElementById('article-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeArticleModal() {
  const modal = document.getElementById('article-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

function renderModalComments(ep) {
  const list = document.getElementById('modal-comments-list');
  list.innerHTML = ep.comments.length
    ? ep.comments.map(c => `
      <div class="p-3.5 rounded-xl bg-espresso-950 border border-white/[0.06]">
        <p class="text-xs font-semibold text-copper-400">${escapeHtml(c.author)}</p>
        <p class="text-xs sm:text-sm text-cream-200 mt-1">${escapeHtml(c.text)}</p>
      </div>
    `).join('')
    : `<p class="text-xs text-cream-400 italic">Sé el primero en dejar una nota sobre este capítulo.</p>`;
}

function openDrawer() {
  const backdrop = document.getElementById('nav-drawer-backdrop');
  const drawer = document.getElementById('nav-drawer');
  if (!backdrop || !drawer) return;
  clearTimeout(drawerCloseTimer);
  backdrop.classList.remove('hidden');
  requestAnimationFrame(() => {
    backdrop.classList.remove('opacity-0');
    drawer.classList.remove('translate-x-full');
  });
}

function closeDrawer() {
  const backdrop = document.getElementById('nav-drawer-backdrop');
  const drawer = document.getElementById('nav-drawer');
  if (!backdrop || !drawer) return;
  backdrop.classList.add('opacity-0');
  drawer.classList.add('translate-x-full');
  clearTimeout(drawerCloseTimer);
  drawerCloseTimer = setTimeout(() => {
    backdrop.classList.add('hidden');
  }, 280);
}

function handleScrollMiniPlayer() {
  const hero = document.getElementById('hero-player');
  const mini = document.getElementById('mini-player');
  if (!hero || !mini) return;
  const threshold = hero.offsetHeight * 0.72;
  if (window.scrollY > threshold) {
    mini.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
  } else {
    mini.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
  }
}
