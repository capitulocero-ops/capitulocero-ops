// -----------------------------------------------------------------------
// 8. INITIALIZATION & EVENT BINDINGS
// -----------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  try {
    if (sessionStorage.getItem('cc_admin_unlocked') === '1') {
      isAdminUnlocked = true;
      document.body.classList.add('admin-unlocked');
    }
  } catch (e) {}

  applyTheme();
  applySiteConfig();
  updatePlayerUI();
  initScrubberEvents();

  // Secret URL trigger (?admin or #admin) opens the private access dialog
  const hasAdminParam = new URLSearchParams(window.location.search).has('admin') || window.location.hash === '#admin';
  if (hasAdminParam) {
    setTimeout(() => openAdminPanel('hero'), 250);
  }

  // Secret 5-tap triggers on brand logo & footer "0" emblem (friendly on mobile)
  const brandLogoLink = document.getElementById('brand-logo-link');
  if (brandLogoLink) brandLogoLink.addEventListener('click', handleSecretUnlockTap);
  const footerEmblem = document.getElementById('footer-secret-emblem');
  if (footerEmblem) footerEmblem.addEventListener('click', handleSecretUnlockTap);

  // Private Admin Auth Form & Backdrop
  document.getElementById('admin-auth-form').addEventListener('submit', (e) => {
    e.preventDefault();
    attemptAdminUnlock(document.getElementById('admin-auth-input').value);
  });
  document.getElementById('admin-auth-modal').addEventListener('click', (e) => {
    if (e.target.id === 'admin-auth-modal') closeAdminAuthModal();
  });

  // Change Admin Access Key Form (inside Theme & Backup tab)
  document.getElementById('adm-pin-form').addEventListener('submit', (e) => {
    e.preventDefault();
    updateAdminAccessKey(document.getElementById('adm-new-pin').value);
  });
  realAudio.addEventListener('timeupdate', () => {
    if (!episodes[currentEpisodeIndex]?.audioUrl) return;
    currentSeconds = Math.floor(realAudio.currentTime);
    updatePlayerUI();
  });
  realAudio.addEventListener('ended', () => {
    if (isRepeat) {
      realAudio.currentTime = 0;
      realAudio.play().catch(() => {});
    } else {
      nextEpisode();
    }
  });

  // Play/Pause controls (Hero + Mini-player)
  document.getElementById('btn-play-pause').addEventListener('click', togglePlayback);
  document.getElementById('mini-play-btn').addEventListener('click', togglePlayback);

  // Prev / Next / Shuffle / Repeat
  document.getElementById('btn-prev').addEventListener('click', prevEpisode);
  document.getElementById('btn-next').addEventListener('click', nextEpisode);

  document.getElementById('btn-shuffle').addEventListener('click', (e) => {
    isShuffle = !isShuffle;
    e.currentTarget.classList.toggle('text-copper-400', isShuffle);
    e.currentTarget.classList.toggle('text-cream-100/85', !isShuffle);
    showToast(isShuffle ? 'Reproducción aleatoria activada' : 'Reproducción aleatoria desactivada');
  });

  document.getElementById('btn-repeat').addEventListener('click', (e) => {
    isRepeat = !isRepeat;
    e.currentTarget.classList.toggle('text-copper-400', isRepeat);
    e.currentTarget.classList.toggle('text-cream-100/85', !isRepeat);
    showToast(isRepeat ? 'Repetir capítulo activado' : 'Repetir capítulo desactivado');
  });

  // Top-left Heart Favorite Toggle
  document.getElementById('hero-like-btn').addEventListener('click', () => {
    isLiked = !isLiked;
    const heartIcon = document.getElementById('hero-heart-icon');
    if (isLiked) {
      heartIcon.setAttribute('fill', themeConfig.accentHex);
      heartIcon.setAttribute('stroke', themeConfig.accentHex);
      heartIcon.classList.add('scale-110');
      showToast(`${siteConfig.brandName} añadido a tus favoritos`);
    } else {
      heartIcon.setAttribute('fill', 'none');
      heartIcon.setAttribute('stroke', 'currentColor');
      heartIcon.classList.remove('scale-110');
      showToast('Eliminado de favoritos');
    }
  });

  // Drawer menu triggers
  document.getElementById('menu-toggle-btn').addEventListener('click', openDrawer);
  document.getElementById('close-drawer-btn').addEventListener('click', closeDrawer);
  document.getElementById('nav-drawer-backdrop').addEventListener('click', closeDrawer);

  // Admin backdrop click closes panel
  document.getElementById('admin-panel-backdrop').addEventListener('click', () => {
    if (!isPeekingLive) closeAdminPanel();
  });

  // Keyboard shortcuts: Ctrl+Shift+E opens Admin Panel, Escape closes open modals
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
      e.preventDefault();
      openAdminPanel();
    } else if (e.key === 'Escape') {
      closeArticleModal();
      closeCodeExplorer();
      closeAdminAuthModal();
    }
  });

  // Direct Click-to-Edit delegation
  document.addEventListener('click', (e) => {
    if (!isDirectEditMode) return;
    if (
      e.target.closest('#admin-panel') ||
      e.target.closest('#direct-edit-banner') ||
      e.target.closest('#admin-fab') ||
      e.target.closest('#code-explorer-modal')
    ) return;
    const target = e.target.closest('[data-edit-tab]');
    if (target) {
      e.preventDefault();
      e.stopPropagation();
      const tab = target.getAttribute('data-edit-tab');
      const focusId = target.getAttribute('data-edit-focus');
      toggleDirectEditMode(false);
      openAdminPanel(tab, focusId);
    }
  }, true);

  // Admin Tab Switching
  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchAdminTab(btn.getAttribute('data-admin-tab')));
  });

  // Live bindings: Hero & Blog text fields
  const liveBind = (id, handler) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', (e) => { handler(e.target.value); applySiteConfig(); });
  };
  liveBind('adm-brand-name', v => siteConfig.brandName = v || 'Capítulo Cero');
  liveBind('adm-hero-scroll', v => siteConfig.heroScrollLabel = v);
  liveBind('adm-hero-eyebrow', v => siteConfig.heroEyebrow = v);
  liveBind('adm-hero-word1', v => siteConfig.heroWord1 = v);
  liveBind('adm-hero-word2', v => siteConfig.heroWord2 = v);
  liveBind('adm-hero-desc', v => siteConfig.heroDescription = v);
  liveBind('adm-drawer-quote', v => siteConfig.drawerQuote = v);
  liveBind('adm-drawer-season', v => siteConfig.drawerSeason = v);
  liveBind('adm-blog-eyebrow', v => siteConfig.blogEyebrow = v);
  liveBind('adm-blog-title', v => siteConfig.blogTitlePrefix = v);
  liveBind('adm-blog-accent', v => siteConfig.blogTitleAccent = v);
  liveBind('adm-blog-desc', v => siteConfig.blogDescription = v);
  liveBind('adm-blog-categories', v => {
    siteConfig.categories = v.split(',').map(s => s.trim()).filter(Boolean);
  });
  liveBind('adm-shelf-eyebrow', v => siteConfig.bookshelfEyebrow = v);
  liveBind('adm-shelf-title', v => siteConfig.bookshelfTitle = v);
  liveBind('adm-shelf-desc', v => siteConfig.bookshelfDescription = v);
  liveBind('adm-news-eyebrow', v => siteConfig.newsletterEyebrow = v);
  liveBind('adm-news-title', v => siteConfig.newsletterTitle = v);
  liveBind('adm-news-desc', v => siteConfig.newsletterDescription = v);
  liveBind('adm-news-btn', v => siteConfig.newsletterBtnText = v);
  liveBind('adm-footer-tagline', v => siteConfig.footerTagline = v);
  liveBind('adm-logo-url', v => siteConfig.logoUrl = v.trim());
  liveBind('adm-bg-url', v => siteConfig.heroBgUrl = v.trim());

  document.getElementById('adm-hero-show-mic').addEventListener('change', (e) => {
    siteConfig.heroShowMic = e.target.checked;
    applySiteConfig();
  });

  // File upload handlers: Logo & Hero background
  document.getElementById('adm-logo-upload').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    siteConfig.logoUrl = URL.createObjectURL(file);
    document.getElementById('adm-logo-url').value = '';
    applySiteConfig();
    showToast('Logotipo cargado');
  });

  document.getElementById('adm-bg-upload').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    siteConfig.heroBgUrl = URL.createObjectURL(file);
    document.getElementById('adm-bg-url').value = '';
    applySiteConfig();
    showToast('Fondo de portada actualizado');
  });

  // File upload handlers: Episode Audio & Cover
  document.getElementById('adm-ep-audio-upload').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    tempEpisodeAudioUrl = URL.createObjectURL(file);
    tempEpisodeAudioName = file.name;
    document.getElementById('adm-ep-audio-url').value = '';
    document.getElementById('adm-ep-audio-status').textContent = file.name;

    // Auto-detect audio duration
    const probe = new Audio(tempEpisodeAudioUrl);
    probe.addEventListener('loadedmetadata', () => {
      if (isFinite(probe.duration) && probe.duration > 1) {
        document.getElementById('adm-ep-duration').value = formatTime(probe.duration);
      }
    });
    showToast(`Audio cargado: ${file.name}`);
  });

  document.getElementById('adm-ep-audio-url').addEventListener('input', (e) => {
    const val = e.target.value.trim();
    tempEpisodeAudioUrl = val;
    tempEpisodeAudioName = val ? 'URL de audio' : '';
    document.getElementById('adm-ep-audio-status').textContent = val ? 'URL enlazada' : 'Sin audio (usa ambiente)';
  });

  document.getElementById('adm-ep-cover-upload').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    tempEpisodeCoverUrl = URL.createObjectURL(file);
    document.getElementById('adm-ep-cover-url').value = '';
    const prev = document.getElementById('adm-ep-cover-preview');
    prev.src = tempEpisodeCoverUrl;
    prev.classList.remove('hidden');
    showToast('Portada de episodio cargada');
  });

  document.getElementById('adm-ep-cover-url').addEventListener('input', (e) => {
    const val = e.target.value.trim();
    tempEpisodeCoverUrl = val;
    const prev = document.getElementById('adm-ep-cover-preview');
    if (val) {
      prev.src = val;
      prev.classList.remove('hidden');
    } else {
      prev.classList.add('hidden');
    }
  });

  // Save Episode form
  document.getElementById('adm-episode-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const rawId = document.getElementById('adm-ep-id').value;
    const paragraphs = document.getElementById('adm-ep-body').value
      .split(/\n\s*\n/)
      .map(p => p.trim())
      .filter(Boolean);
    const timestamps = document.getElementById('adm-ep-timestamps').value
      .split('\n')
      .map(line => line.trim())
      .filter(Boolean)
      .map(line => {
        const [t, ...rest] = line.split('|');
        const timeSec = parseDurationToSeconds(t);
        const txt = rest.join('|').trim() || 'Momento clave';
        return { timeSec, label: `${formatTime(timeSec)} · ${txt}` };
      });

    const payload = {
      number: document.getElementById('adm-ep-number').value.trim(),
      category: document.getElementById('adm-ep-category').value || siteConfig.categories[0] || 'General',
      date: document.getElementById('adm-ep-date').value.trim(),
      readTime: document.getElementById('adm-ep-readtime').value.trim() || '5 min de lectura',
      durationSec: parseDurationToSeconds(document.getElementById('adm-ep-duration').value),
      title: document.getElementById('adm-ep-title').value.trim(),
      shortLabel: document.getElementById('adm-ep-short').value.trim(),
      book: document.getElementById('adm-ep-book').value.trim(),
      audioUrl: tempEpisodeAudioUrl,
      audioName: tempEpisodeAudioName,
      coverUrl: tempEpisodeCoverUrl,
      excerpt: document.getElementById('adm-ep-excerpt').value.trim(),
      quote: document.getElementById('adm-ep-quote').value.trim(),
      paragraphs: paragraphs.length ? paragraphs : [document.getElementById('adm-ep-excerpt').value.trim()],
      timestamps
    };

    if (rawId === '') {
      const nextId = episodes.length ? Math.max(...episodes.map(x => x.id)) + 1 : 0;
      episodes.unshift({ id: nextId, initialSec: 0, comments: [], ...payload });
      showToast('Nuevo episodio publicado');
    } else {
      const idNum = parseInt(rawId, 10);
      const idx = episodes.findIndex(x => x.id === idNum);
      if (idx !== -1) {
        episodes[idx] = { ...episodes[idx], ...payload };
        showToast('Episodio actualizado');
      }
    }

    renderFeaturedArticle();
    renderBlogGrid();
    updatePlayerUI();
    cancelEpisodeForm();
  });

  // Book cover upload & Save Book form
  document.getElementById('adm-book-cover-upload').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    tempBookCoverUrl = URL.createObjectURL(file);
    document.getElementById('adm-book-cover-url').value = '';
    showToast('Portada de libro cargada');
  });

  document.getElementById('adm-book-cover-url').addEventListener('input', (e) => {
    tempBookCoverUrl = e.target.value.trim();
  });

  document.getElementById('adm-book-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const rawId = document.getElementById('adm-book-id').value;
    const payload = {
      tag: document.getElementById('adm-book-tag').value.trim(),
      year: document.getElementById('adm-book-year').value.trim(),
      title: document.getElementById('adm-book-title').value.trim(),
      author: document.getElementById('adm-book-author').value.trim(),
      description: document.getElementById('adm-book-desc').value.trim(),
      coverUrl: tempBookCoverUrl,
      linkedEpisodeId: parseInt(document.getElementById('adm-book-episode').value, 10) || episodes[0]?.id || 0
    };

    if (rawId === '') {
      const nextId = bookshelf.length ? Math.max(...bookshelf.map(x => x.id)) + 1 : 0;
      bookshelf.push({ id: nextId, ...payload });
      showToast('Libro agregado a la estantería');
    } else {
      const idNum = parseInt(rawId, 10);
      const idx = bookshelf.findIndex(x => x.id === idNum);
      if (idx !== -1) bookshelf[idx] = { ...bookshelf[idx], ...payload };
      showToast('Libro actualizado');
    }
    renderBookshelf();
    cancelBookForm();
  });

  // Live Theme Color Pickers
  document.getElementById('adm-theme-accent').addEventListener('input', (e) => {
    themeConfig.accentHex = e.target.value;
    applyTheme();
  });
  document.getElementById('adm-theme-bg').addEventListener('input', (e) => {
    themeConfig.bgHex = e.target.value;
    applyTheme();
  });
  document.getElementById('adm-theme-text').addEventListener('input', (e) => {
    themeConfig.textHex = e.target.value;
    applyTheme();
  });

  // Import JSON Backup
  document.getElementById('adm-import-json').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed.siteConfig) siteConfig = { ...defaultSiteConfig, ...parsed.siteConfig };
        if (parsed.themeConfig) themeConfig = { ...defaultThemeConfig, ...parsed.themeConfig };
        if (Array.isArray(parsed.episodes) && parsed.episodes.length) episodes = parsed.episodes;
        if (Array.isArray(parsed.bookshelf)) bookshelf = parsed.bookshelf;
        currentEpisodeIndex = 0;
        currentSeconds = episodes[0]?.initialSec ?? 0;
        applyTheme();
        applySiteConfig();
        updatePlayerUI();
        populateAdminFields();
        renderAdminEpisodesList();
        renderAdminBooksList();
        showToast('Respaldo JSON importado correctamente');
      } catch (err) {
        showToast('El archivo JSON no tiene un formato válido');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  // Modal close triggers
  document.getElementById('close-modal-btn').addEventListener('click', closeArticleModal);
  document.getElementById('article-modal').addEventListener('click', (e) => {
    if (e.target.id === 'article-modal') closeArticleModal();
  });
  document.getElementById('code-explorer-modal').addEventListener('click', (e) => {
    if (e.target.id === 'code-explorer-modal') closeCodeExplorer();
  });

  // Comment form inside reader modal
  document.getElementById('comment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const authorInput = document.getElementById('comment-author');
    const textInput = document.getElementById('comment-text');
    const ep = episodes.find(item => item.id === currentModalEpisodeId);
    if (ep && authorInput.value.trim() && textInput.value.trim()) {
      ep.comments.push({
        author: authorInput.value.trim(),
        text: textInput.value.trim()
      });
      renderModalComments(ep);
      authorInput.value = '';
      textInput.value = '';
      showToast('Tu nota fue publicada en este capítulo');
    }
  });

  // Newsletter subscription form
  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletter-email');
    if (emailInput.value.trim()) {
      showToast(`¡Bienvenido! Enviaremos las cartas a ${emailInput.value.trim()}`);
      emailInput.value = '';
    }
  });

  // Scroll listener for mini-player
  window.addEventListener('scroll', handleScrollMiniPlayer, { passive: true });
});
