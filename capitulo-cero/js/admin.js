// -----------------------------------------------------------------------
// 6. ADMIN PANEL STUDIO: PRIVATE ACCESS, TABS, LIVE EDITING & CRUD
// -----------------------------------------------------------------------
function openAdminAuthModal(afterUnlock = null) {
  if (isAdminUnlocked) {
    if (typeof afterUnlock === 'function') afterUnlock();
    return;
  }
  pendingAdminAction = afterUnlock;
  const modal = document.getElementById('admin-auth-modal');
  const input = document.getElementById('admin-auth-input');
  const err = document.getElementById('admin-auth-error');
  if (!modal || !input || !err) return;
  input.value = '';
  err.classList.add('hidden');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  setTimeout(() => input.focus(), 80);
}

function closeAdminAuthModal() {
  const modal = document.getElementById('admin-auth-modal');
  const input = document.getElementById('admin-auth-input');
  const err = document.getElementById('admin-auth-error');
  pendingAdminAction = null;
  if (input) input.value = '';
  if (err) err.classList.add('hidden');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function attemptAdminUnlock(rawKey) {
  const expected = siteConfig.adminKeyEncoded || defaultSiteConfig.adminKeyEncoded;
  const err = document.getElementById('admin-auth-error');
  if (encodeAccessKey(rawKey.trim()) !== expected) {
    if (err) err.classList.remove('hidden');
    const input = document.getElementById('admin-auth-input');
    if (input) {
      input.select();
      input.classList.remove('admin-field-focus');
      void input.offsetWidth;
      input.classList.add('admin-field-focus');
    }
    return false;
  }

  clearTimeout(adminLockTimer);
  isAdminUnlocked = true;
  document.body.classList.add('admin-unlocked');
  try { sessionStorage.setItem('cc_admin_unlocked', '1'); } catch (e) {}

  const nextAction = pendingAdminAction;
  closeAdminAuthModal();
  showToast('Modo editor desbloqueado');
  if (typeof nextAction === 'function') {
    nextAction();
  }
  return true;
}

function lockAdminSession() {
  closeAdminPanel();
  closeCodeExplorer();
  toggleDirectEditMode(false);
  isAdminUnlocked = false;
  try { sessionStorage.removeItem('cc_admin_unlocked'); } catch (e) {}
  clearTimeout(adminLockTimer);
  adminLockTimer = setTimeout(() => {
    if (!isAdminUnlocked) {
      document.body.classList.remove('admin-unlocked');
    }
  }, 300);
  showToast('Editor oculto: ahora ves el sitio como el público');
}

function handleSecretUnlockTap() {
  if (isDirectEditMode) return;
  secretTapCount += 1;
  clearTimeout(secretTapTimer);
  secretTapTimer = setTimeout(() => {
    secretTapCount = 0;
  }, 2200);
  if (secretTapCount >= 5) {
    secretTapCount = 0;
    clearTimeout(secretTapTimer);
    openAdminPanel('hero');
  }
}

function updateAdminAccessKey(newRawKey) {
  const cleaned = String(newRawKey ?? '').trim();
  if (cleaned.length < 4) {
    showToast('La clave debe tener al menos 4 caracteres');
    return false;
  }
  siteConfig.adminKeyEncoded = encodeAccessKey(cleaned);
  const input = document.getElementById('adm-new-pin');
  if (input) input.value = '';
  showToast('Clave de acceso actualizada (descarga el respaldo para conservarla)');
  return true;
}

function openAdminPanel(tab = 'hero', focusInputId = null) {
  if (!isAdminUnlocked) {
    openAdminAuthModal(() => openAdminPanel(tab, focusInputId));
    return;
  }
  populateAdminFields();
  switchAdminTab(tab);
  const panel = document.getElementById('admin-panel');
  const backdrop = document.getElementById('admin-panel-backdrop');

  backdrop.classList.remove('hidden');
  requestAnimationFrame(() => {
    backdrop.classList.toggle('opacity-0', isPeekingLive);
    panel.classList.remove('translate-x-full');
  });

  if (focusInputId) {
    setTimeout(() => {
      const el = document.getElementById(focusInputId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
        el.classList.remove('admin-field-focus');
        void el.offsetWidth;
        el.classList.add('admin-field-focus');
      }
    }, 320);
  }
}

function closeAdminPanel() {
  const panel = document.getElementById('admin-panel');
  const backdrop = document.getElementById('admin-panel-backdrop');
  backdrop.classList.add('opacity-0');
  panel.classList.add('translate-x-full');
  setTimeout(() => {
    backdrop.classList.add('hidden');
  }, 280);
}

function toggleBackdropPeek() {
  isPeekingLive = !isPeekingLive;
  const backdrop = document.getElementById('admin-panel-backdrop');
  const btn = document.getElementById('admin-split-toggle-btn');
  backdrop.classList.toggle('opacity-0', isPeekingLive);
  backdrop.style.pointerEvents = isPeekingLive ? 'none' : 'auto';
  btn.textContent = isPeekingLive ? 'Fondo normal' : 'Ver vivo';
}

function toggleDirectEditMode(forceState = null) {
  if (forceState === false) {
    isDirectEditMode = false;
  } else if (!isAdminUnlocked) {
    return;
  } else {
    isDirectEditMode = forceState !== null ? forceState : !isDirectEditMode;
  }
  document.body.classList.toggle('edit-mode-active', isDirectEditMode);
  const banner = document.getElementById('direct-edit-banner');
  const btn = document.getElementById('admin-direct-edit-btn');
  banner.classList.toggle('hidden', !isDirectEditMode);
  banner.classList.toggle('flex', isDirectEditMode);
  btn.classList.toggle('bg-copper-500', isDirectEditMode);
  btn.classList.toggle('text-espresso-950', isDirectEditMode);
  if (isDirectEditMode) {
    closeAdminPanel();
    showToast('Haz clic en cualquier título, texto o sección para editarlo');
  }
}

function switchAdminTab(tabName) {
  document.querySelectorAll('.admin-pane').forEach(p => p.classList.add('hidden'));
  const targetPane = document.getElementById(`admin-pane-${tabName}`);
  if (targetPane) targetPane.classList.remove('hidden');

  document.querySelectorAll('.admin-tab-btn').forEach(b => {
    const active = b.getAttribute('data-admin-tab') === tabName;
    b.classList.toggle('bg-copper-500', active);
    b.classList.toggle('text-espresso-950', active);
    b.classList.toggle('text-cream-300', !active);
  });

  if (tabName === 'episodes') renderAdminEpisodesList();
  if (tabName === 'bookshelf') renderAdminBooksList();
}

function populateAdminFields() {
  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val ?? '';
  };

  // Hero tab
  set('adm-brand-name', siteConfig.brandName);
  set('adm-hero-scroll', siteConfig.heroScrollLabel);
  set('adm-hero-eyebrow', siteConfig.heroEyebrow);
  set('adm-hero-word1', siteConfig.heroWord1);
  set('adm-hero-word2', siteConfig.heroWord2);
  set('adm-hero-desc', siteConfig.heroDescription);
  document.getElementById('adm-hero-show-mic').checked = !!siteConfig.heroShowMic;
  set('adm-logo-url', siteConfig.logoUrl.startsWith('blob:') ? '' : siteConfig.logoUrl);
  set('adm-bg-url', siteConfig.heroBgUrl.startsWith('blob:') ? '' : siteConfig.heroBgUrl);
  set('adm-drawer-quote', siteConfig.drawerQuote);
  set('adm-drawer-season', siteConfig.drawerSeason);

  // Blog tab
  set('adm-blog-eyebrow', siteConfig.blogEyebrow);
  set('adm-blog-title', siteConfig.blogTitlePrefix);
  set('adm-blog-accent', siteConfig.blogTitleAccent);
  set('adm-blog-desc', siteConfig.blogDescription);
  set('adm-blog-categories', siteConfig.categories.join(', '));
  set('adm-shelf-eyebrow', siteConfig.bookshelfEyebrow);
  set('adm-shelf-title', siteConfig.bookshelfTitle);
  set('adm-shelf-desc', siteConfig.bookshelfDescription);
  set('adm-news-eyebrow', siteConfig.newsletterEyebrow);
  set('adm-news-title', siteConfig.newsletterTitle);
  set('adm-news-desc', siteConfig.newsletterDescription);
  set('adm-news-btn', siteConfig.newsletterBtnText);
  set('adm-footer-tagline', siteConfig.footerTagline);

  // Theme tab
  set('adm-theme-accent', themeConfig.accentHex);
  set('adm-theme-bg', themeConfig.bgHex);
  set('adm-theme-text', themeConfig.textHex);
}

function clearCustomLogo() {
  siteConfig.logoUrl = '';
  document.getElementById('adm-logo-url').value = '';
  document.getElementById('adm-logo-upload').value = '';
  applySiteConfig();
  showToast('Logotipo original restaurado');
}

function clearHeroBg() {
  siteConfig.heroBgUrl = '';
  document.getElementById('adm-bg-url').value = '';
  document.getElementById('adm-bg-upload').value = '';
  applySiteConfig();
  showToast('Fondo de estudio restaurado');
}

// --- Episodes Admin CRUD ---
function renderAdminEpisodesList() {
  const list = document.getElementById('adm-episodes-list');
  list.innerHTML = episodes.map(ep => {
    const isFeatured = ep.id === siteConfig.featuredEpisodeId;
    const confirmDel = pendingDeleteEpisodeId === ep.id;
    return `
      <div class="p-3.5 rounded-xl bg-espresso-950 border ${isFeatured ? 'border-copper-500/50' : 'border-white/10'} flex items-start justify-between gap-3">
        <div class="min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-[11px] font-semibold text-copper-400">${escapeHtml(ep.number)}</span>
            <span class="text-[11px] text-cream-400">${escapeHtml(ep.category)}</span>
            ${isFeatured ? '<span class="px-2 py-0.5 rounded-full bg-copper-500/20 text-copper-400 text-[10px]">Destacado</span>' : ''}
            ${ep.audioUrl ? '<span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px]">Audio cargado</span>' : ''}
          </div>
          <p class="text-xs font-medium text-cream-50 truncate mt-1">${escapeHtml(ep.title)}</p>
          <p class="text-[11px] text-cream-400 mt-0.5">${formatTime(ep.durationSec)} · ${ep.comments.length} notas</p>
        </div>
        <div class="flex flex-col sm:flex-row items-end sm:items-center gap-1.5 flex-shrink-0">
          ${!isFeatured ? `<button type="button" onclick="setFeaturedEpisode(${ep.id})" class="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-copper-500/20 text-[11px] text-cream-200 hover:text-copper-400">Destacar</button>` : ''}
          <button type="button" onclick="openEpisodeForm(${ep.id})" class="px-2.5 py-1 rounded-lg bg-copper-500/15 hover:bg-copper-500/30 text-[11px] text-copper-400 font-medium">Editar</button>
          <button type="button" onclick="requestDeleteEpisode(${ep.id})" class="px-2.5 py-1 rounded-lg ${confirmDel ? 'bg-red-500 text-white' : 'bg-white/5 text-red-300 hover:bg-red-500/20'} text-[11px]">
            ${confirmDel ? '¿Confirmar?' : 'Borrar'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function setFeaturedEpisode(id) {
  siteConfig.featuredEpisodeId = id;
  renderFeaturedArticle();
  renderAdminEpisodesList();
  showToast('Episodio destacado actualizado');
}

function requestDeleteEpisode(id) {
  if (episodes.length <= 1) {
    showToast('Debe existir al menos un episodio en el blog');
    return;
  }
  if (pendingDeleteEpisodeId !== id) {
    pendingDeleteEpisodeId = id;
    renderAdminEpisodesList();
    return;
  }
  episodes = episodes.filter(e => e.id !== id);
  pendingDeleteEpisodeId = null;
  if (siteConfig.featuredEpisodeId === id) {
    siteConfig.featuredEpisodeId = episodes[0].id;
  }
  if (currentEpisodeIndex >= episodes.length) currentEpisodeIndex = 0;
  renderFeaturedArticle();
  renderBlogGrid();
  updatePlayerUI();
  renderAdminEpisodesList();
  showToast('Episodio eliminado');
}

function openEpisodeForm(episodeId) {
  document.getElementById('adm-episodes-list').classList.add('hidden');
  const form = document.getElementById('adm-episode-form');
  form.classList.remove('hidden');

  const catSelect = document.getElementById('adm-ep-category');
  catSelect.innerHTML = siteConfig.categories.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');

  tempEpisodeAudioUrl = '';
  tempEpisodeAudioName = '';
  tempEpisodeCoverUrl = '';
  document.getElementById('adm-ep-audio-upload').value = '';
  document.getElementById('adm-ep-cover-upload').value = '';

  const coverPrev = document.getElementById('adm-ep-cover-preview');
  const commentsBox = document.getElementById('adm-ep-comments-box');

  if (episodeId === null) {
    document.getElementById('adm-ep-form-heading').textContent = 'Nuevo episodio / entrada';
    document.getElementById('adm-ep-id').value = '';
    document.getElementById('adm-ep-number').value = `Ep. ${String(episodes.length + 1).padStart(2, '0')}`;
    document.getElementById('adm-ep-date').value = new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });
    document.getElementById('adm-ep-title').value = '';
    document.getElementById('adm-ep-short').value = '';
    document.getElementById('adm-ep-duration').value = '15:00';
    document.getElementById('adm-ep-readtime').value = '5 min de lectura';
    document.getElementById('adm-ep-audio-url').value = '';
    document.getElementById('adm-ep-audio-status').textContent = 'Sin audio (usa ambiente)';
    document.getElementById('adm-ep-cover-url').value = '';
    coverPrev.classList.add('hidden');
    document.getElementById('adm-ep-book').value = '';
    document.getElementById('adm-ep-excerpt').value = '';
    document.getElementById('adm-ep-quote').value = '';
    document.getElementById('adm-ep-body').value = '';
    document.getElementById('adm-ep-timestamps').value = '00:30 | Inicio de la conversación';
    commentsBox.classList.add('hidden');
  } else {
    const ep = episodes.find(e => e.id === episodeId);
    if (!ep) return;
    document.getElementById('adm-ep-form-heading').textContent = `Editando ${ep.number}`;
    document.getElementById('adm-ep-id').value = ep.id;
    document.getElementById('adm-ep-number').value = ep.number;
    catSelect.value = ep.category;
    document.getElementById('adm-ep-date').value = ep.date;
    document.getElementById('adm-ep-title').value = ep.title;
    document.getElementById('adm-ep-short').value = ep.shortLabel;
    document.getElementById('adm-ep-duration').value = formatTime(ep.durationSec);
    document.getElementById('adm-ep-readtime').value = ep.readTime;
    tempEpisodeAudioUrl = ep.audioUrl || '';
    tempEpisodeAudioName = ep.audioName || '';
    document.getElementById('adm-ep-audio-url').value = tempEpisodeAudioUrl.startsWith('blob:') ? '' : tempEpisodeAudioUrl;
    document.getElementById('adm-ep-audio-status').textContent = tempEpisodeAudioUrl
      ? (tempEpisodeAudioName || 'Audio enlazado listo')
      : 'Sin audio (usa ambiente)';
    tempEpisodeCoverUrl = ep.coverUrl || '';
    document.getElementById('adm-ep-cover-url').value = tempEpisodeCoverUrl.startsWith('blob:') ? '' : tempEpisodeCoverUrl;
    if (tempEpisodeCoverUrl) {
      coverPrev.src = tempEpisodeCoverUrl;
      coverPrev.classList.remove('hidden');
    } else {
      coverPrev.classList.add('hidden');
    }
    document.getElementById('adm-ep-book').value = ep.book || '';
    document.getElementById('adm-ep-excerpt').value = ep.excerpt || '';
    document.getElementById('adm-ep-quote').value = ep.quote || '';
    document.getElementById('adm-ep-body').value = (ep.paragraphs || []).join('\n\n');
    document.getElementById('adm-ep-timestamps').value = (ep.timestamps || [])
      .map(t => `${formatTime(t.timeSec)} | ${t.label.replace(/^\d{2}:\d{2}\s*·\s*/, '')}`)
      .join('\n');

    renderAdminCommentsModeration(ep);
  }
}

function renderAdminCommentsModeration(ep) {
  const box = document.getElementById('adm-ep-comments-box');
  const list = document.getElementById('adm-ep-comments-list');
  if (!ep.comments.length) {
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  list.innerHTML = ep.comments.map((c, idx) => `
    <div class="flex items-start justify-between gap-2 p-2 rounded-lg bg-espresso-950 text-[11px]">
      <p class="text-cream-200"><strong class="text-copper-400">${escapeHtml(c.author)}:</strong> ${escapeHtml(c.text)}</p>
      <button type="button" onclick="deleteComment(${ep.id}, ${idx})" class="text-red-300 hover:text-red-200 flex-shrink-0">Quitar</button>
    </div>
  `).join('');
}

function deleteComment(epId, commentIndex) {
  const ep = episodes.find(e => e.id === epId);
  if (!ep) return;
  ep.comments.splice(commentIndex, 1);
  renderAdminCommentsModeration(ep);
  if (currentModalEpisodeId === epId) renderModalComments(ep);
  showToast('Comentario eliminado');
}

function cancelEpisodeForm() {
  document.getElementById('adm-episode-form').classList.add('hidden');
  document.getElementById('adm-episodes-list').classList.remove('hidden');
  renderAdminEpisodesList();
}

function clearEpisodeAudioField() {
  tempEpisodeAudioUrl = '';
  tempEpisodeAudioName = '';
  document.getElementById('adm-ep-audio-url').value = '';
  document.getElementById('adm-ep-audio-upload').value = '';
  document.getElementById('adm-ep-audio-status').textContent = 'Sin audio (usa ambiente)';
}

function clearEpisodeCoverField() {
  tempEpisodeCoverUrl = '';
  document.getElementById('adm-ep-cover-url').value = '';
  document.getElementById('adm-ep-cover-upload').value = '';
  document.getElementById('adm-ep-cover-preview').classList.add('hidden');
}

// --- Bookshelf Admin CRUD ---
function renderAdminBooksList() {
  const list = document.getElementById('adm-books-list');
  list.innerHTML = bookshelf.map(book => {
    const confirmDel = pendingDeleteBookId === book.id;
    return `
      <div class="p-3.5 rounded-xl bg-espresso-950 border border-white/10 flex items-center justify-between gap-3">
        <div class="min-w-0">
          <p class="text-[11px] text-copper-400">${escapeHtml(book.tag)} · ${escapeHtml(book.year)}</p>
          <p class="text-xs font-medium text-cream-50 truncate">${escapeHtml(book.title)}</p>
          <p class="text-[11px] text-cream-400 truncate">${escapeHtml(book.author)}</p>
        </div>
        <div class="flex items-center gap-1.5 flex-shrink-0">
          <button type="button" onclick="openBookForm(${book.id})" class="px-2.5 py-1 rounded-lg bg-copper-500/15 hover:bg-copper-500/30 text-[11px] text-copper-400 font-medium">Editar</button>
          <button type="button" onclick="requestDeleteBook(${book.id})" class="px-2.5 py-1 rounded-lg ${confirmDel ? 'bg-red-500 text-white' : 'bg-white/5 text-red-300 hover:bg-red-500/20'} text-[11px]">
            ${confirmDel ? '¿Confirmar?' : 'Borrar'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openBookForm(bookId) {
  document.getElementById('adm-books-list').classList.add('hidden');
  const form = document.getElementById('adm-book-form');
  form.classList.remove('hidden');

  const epSelect = document.getElementById('adm-book-episode');
  epSelect.innerHTML = episodes.map(e => `<option value="${e.id}">${escapeHtml(e.shortLabel)}</option>`).join('');

  tempBookCoverUrl = '';
  document.getElementById('adm-book-cover-upload').value = '';

  if (bookId === null) {
    document.getElementById('adm-book-form-heading').textContent = 'Nuevo libro';
    document.getElementById('adm-book-id').value = '';
    document.getElementById('adm-book-tag').value = `Episodio ${String(bookshelf.length + 1).padStart(2, '0')}`;
    document.getElementById('adm-book-year').value = '2026';
    document.getElementById('adm-book-title').value = '';
    document.getElementById('adm-book-author').value = '';
    document.getElementById('adm-book-desc').value = '';
    document.getElementById('adm-book-cover-url').value = '';
  } else {
    const b = bookshelf.find(item => item.id === bookId);
    if (!b) return;
    document.getElementById('adm-book-form-heading').textContent = 'Editar libro';
    document.getElementById('adm-book-id').value = b.id;
    document.getElementById('adm-book-tag').value = b.tag;
    document.getElementById('adm-book-year').value = b.year;
    document.getElementById('adm-book-title').value = b.title;
    document.getElementById('adm-book-author').value = b.author;
    document.getElementById('adm-book-desc').value = b.description;
    epSelect.value = b.linkedEpisodeId;
    tempBookCoverUrl = b.coverUrl || '';
    document.getElementById('adm-book-cover-url').value = tempBookCoverUrl.startsWith('blob:') ? '' : tempBookCoverUrl;
  }
}

function cancelBookForm() {
  document.getElementById('adm-book-form').classList.add('hidden');
  document.getElementById('adm-books-list').classList.remove('hidden');
  renderAdminBooksList();
}

function clearBookCoverField() {
  tempBookCoverUrl = '';
  document.getElementById('adm-book-cover-url').value = '';
  document.getElementById('adm-book-cover-upload').value = '';
}

function requestDeleteBook(id) {
  if (pendingDeleteBookId !== id) {
    pendingDeleteBookId = id;
    renderAdminBooksList();
    return;
  }
  bookshelf = bookshelf.filter(b => b.id !== id);
  pendingDeleteBookId = null;
  renderBookshelf();
  renderAdminBooksList();
  showToast('Libro eliminado de la estantería');
}

function applyThemePreset(accent, bg, text) {
  themeConfig.accentHex = accent;
  themeConfig.bgHex = bg;
  themeConfig.textHex = text;
  applyTheme();
  showToast('Paleta de colores aplicada');
}

function handleResetSiteClick() {
  const btn = document.getElementById('adm-reset-btn');
  const hint = document.getElementById('adm-reset-hint');
  if (!btn.dataset.armed) {
    btn.dataset.armed = '1';
    btn.classList.add('bg-red-500/20');
    hint.classList.remove('hidden');
    clearTimeout(resetConfirmTimer);
    resetConfirmTimer = setTimeout(() => {
      delete btn.dataset.armed;
      btn.classList.remove('bg-red-500/20');
      hint.classList.add('hidden');
    }, 4500);
    return;
  }
  delete btn.dataset.armed;
  btn.classList.remove('bg-red-500/20');
  hint.classList.add('hidden');
  siteConfig = deepClone(defaultSiteConfig);
  themeConfig = deepClone(defaultThemeConfig);
  episodes = deepClone(defaultEpisodes);
  bookshelf = deepClone(defaultBookshelf);
  currentEpisodeIndex = 0;
  currentSeconds = episodes[0].initialSec;
  applyTheme();
  applySiteConfig();
  updatePlayerUI();
  populateAdminFields();
  showToast('Diseño y textos originales restaurados');
}
