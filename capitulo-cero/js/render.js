// -----------------------------------------------------------------------
// 5. DYNAMIC THEME, SITE CONFIG, BLOG, BOOKSHELF, READER MODAL & DRAWER
// -----------------------------------------------------------------------
function applyTheme() {
  const root = document.documentElement;
  const accent = normalizeHex(themeConfig.accentHex, defaultThemeConfig.accentHex);
  const bg = normalizeHex(themeConfig.bgHex, defaultThemeConfig.bgHex);
  const text = normalizeHex(themeConfig.textHex, defaultThemeConfig.textHex);

  // Espresso / surface scale derived from base background
  root.style.setProperty("--bg-main", bg);
  root.style.setProperty("--c-espresso-950", hexToRgbTriplet(adjustHexColor(bg, -3)));
  root.style.setProperty("--c-espresso-900", hexToRgbTriplet(adjustHexColor(bg, 4)));
  root.style.setProperty("--c-espresso-850", hexToRgbTriplet(adjustHexColor(bg, 11)));
  root.style.setProperty("--c-espresso-800", hexToRgbTriplet(adjustHexColor(bg, 19)));
  root.style.setProperty("--c-espresso-700", hexToRgbTriplet(adjustHexColor(bg, 34)));

  // Copper / accent scale derived from accent color
  root.style.setProperty("--c-copper-400", hexToRgbTriplet(adjustHexColor(accent, 18)));
  root.style.setProperty("--c-copper-500", hexToRgbTriplet(accent));
  root.style.setProperty("--c-copper-600", hexToRgbTriplet(adjustHexColor(accent, -24)));
  root.style.setProperty("--c-copper-700", hexToRgbTriplet(adjustHexColor(accent, -56)));

  // Cream / ink scale derived from base text color
  root.style.setProperty("--c-cream-50", hexToRgbTriplet(adjustHexColor(text, 10)));
  root.style.setProperty("--c-cream-100", hexToRgbTriplet(text));
  root.style.setProperty("--c-cream-200", hexToRgbTriplet(adjustHexColor(text, -16)));
  root.style.setProperty("--c-cream-300", hexToRgbTriplet(adjustHexColor(text, -44)));
  root.style.setProperty("--c-cream-400", hexToRgbTriplet(adjustHexColor(text, -80)));

  // Sync SVG vector emblem and giant POD CAST typography colors
  const outerPath = document.getElementById("brand-logo-outer-path");
  const pageLeft = document.getElementById("brand-logo-page-left");
  const pageRight = document.getElementById("brand-logo-page-right");
  const leaves = document.getElementById("brand-logo-leaves");
  const outlineGroup = document.getElementById("svg-copper-outline-group");
  const fillGroup = document.getElementById("svg-solid-fill-group");
  const heartIcon = document.getElementById("hero-heart-icon");

  if (outerPath) outerPath.setAttribute("fill", accent);
  if (pageLeft) pageLeft.setAttribute("stroke", accent);
  if (pageRight) pageRight.setAttribute("stroke", accent);
  if (leaves) leaves.setAttribute("fill", accent);
  if (outlineGroup) outlineGroup.setAttribute("stroke", accent);
  if (fillGroup) fillGroup.setAttribute("fill", text);
  if (heartIcon && isLiked) {
    heartIcon.setAttribute("fill", accent);
    heartIcon.setAttribute("stroke", accent);
  }
}

function applySiteConfig() {
  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val ?? "";
  };

  document.title = `${siteConfig.brandName} — Podcast & Blog Literario`;

  // Brand & Logo
  setTxt("brand-logo-name", siteConfig.brandName);
  setTxt("drawer-brand-name", siteConfig.brandName);
  setTxt("footer-brand-name", siteConfig.brandName);

  const safeLogo = sanitizeMediaUrl(siteConfig.logoUrl);
  const logoImg = document.getElementById("brand-logo-img");
  const logoSvg = document.getElementById("brand-logo-svg");
  if (logoImg && logoSvg) {
    if (safeLogo) {
      logoImg.src = safeLogo;
      logoImg.classList.remove("hidden");
      logoSvg.classList.add("hidden");
    } else {
      logoImg.removeAttribute("src");
      logoImg.classList.add("hidden");
      logoSvg.classList.remove("hidden");
    }
  }

  // Hero background image
  const safeBg = sanitizeMediaUrl(siteConfig.heroBgUrl);
  document.documentElement.style.setProperty(
    "--hero-bg-image",
    safeBg ? `url("${safeBg.replace(/"/g, '\\"')}")` : "none"
  );

  // Hero copy & giant POD CAST SVG
  setTxt("hero-eyebrow", siteConfig.heroEyebrow);
  setTxt("hero-description", siteConfig.heroDescription);
  setTxt("hero-scroll-label", siteConfig.heroScrollLabel);

  const w1 = String(siteConfig.heroWord1 || "POD").toUpperCase();
  const w2 = String(siteConfig.heroWord2 || "CAST").toUpperCase();
  setTxt("svg-outline-line1", w1);
  setTxt("svg-fill-line1", w1);
  setTxt("svg-outline-line2", w2);
  setTxt("svg-fill-line2", w2);

  const micGroup = document.getElementById("svg-mic-group");
  if (micGroup) micGroup.style.display = siteConfig.heroShowMic ? "" : "none";

  // Drawer
  setTxt("drawer-quote", siteConfig.drawerQuote);
  setTxt("drawer-season", siteConfig.drawerSeason);

  // Blog headers
  setTxt("blog-eyebrow", siteConfig.blogEyebrow);
  setTxt("blog-title-prefix", siteConfig.blogTitlePrefix);
  setTxt("blog-title-accent", siteConfig.blogTitleAccent);
  setTxt("blog-description", siteConfig.blogDescription);

  // Bookshelf headers
  setTxt("bookshelf-eyebrow", siteConfig.bookshelfEyebrow);
  setTxt("bookshelf-title", siteConfig.bookshelfTitle);
  setTxt("bookshelf-description", siteConfig.bookshelfDescription);

  // Newsletter & Footer
  setTxt("newsletter-eyebrow", siteConfig.newsletterEyebrow);
  setTxt("newsletter-title", siteConfig.newsletterTitle);
  setTxt("newsletter-description", siteConfig.newsletterDescription);
  setTxt("newsletter-submit-btn", siteConfig.newsletterBtnText);
  setTxt("footer-tagline", siteConfig.footerTagline);

  if (activeCategory !== "Todos" && !siteConfig.categories.includes(activeCategory)) {
    activeCategory = "Todos";
  }

  renderCategoryFilters();
  renderFeaturedArticle();
  renderBlogGrid();
  renderBookshelf();
}

function setCategoryFilter(category) {
  activeCategory = category;
  renderCategoryFilters();
  renderBlogGrid();
}

function renderCategoryFilters() {
  const container = document.getElementById("category-filters");
  if (!container) return;
  const cats = ["Todos", ...(siteConfig.categories || [])];
  container.innerHTML = "";
  cats.forEach(cat => {
    const btn = document.createElement("button");
    btn.type = "button";
    const active = cat === activeCategory;
    btn.className = active
      ? "px-3.5 py-1.5 rounded-full text-xs font-medium bg-copper-500 text-espresso-950 transition-colors"
      : "px-3.5 py-1.5 rounded-full text-xs font-medium bg-espresso-900 border border-white/10 text-cream-300 hover:border-copper-500/50 hover:text-cream-100 transition-colors";
    btn.textContent = cat;
    btn.addEventListener("click", () => setCategoryFilter(cat));
    container.appendChild(btn);
  });
}

function renderFeaturedArticle() {
  const container = document.getElementById("featured-article-container");
  if (!container) return;
  const ep = episodes.find(e => e.id === siteConfig.featuredEpisodeId) || episodes[0];
  if (!ep) {
    container.innerHTML = "";
    return;
  }
  const cover = sanitizeMediaUrl(ep.coverUrl);
  container.innerHTML = `
    <div class="relative z-10 grid grid-cols-1 ${cover ? "lg:grid-cols-12" : "lg:grid-cols-1"} gap-8 items-center">
      <div class="${cover ? "lg:col-span-7" : ""} space-y-4">
        <div class="flex flex-wrap items-center gap-2.5 text-xs">
          <span class="px-2.5 py-1 rounded-full bg-copper-500/20 border border-copper-500/35 text-copper-400 font-medium">${escapeHtml(ep.number)} · Destacado</span>
          <span class="text-cream-400">${escapeHtml(ep.category)}</span>
          <span class="text-cream-400">•</span>
          <span class="text-cream-400">${escapeHtml(ep.date)}</span>
          <span class="text-cream-400">•</span>
          <span class="text-cream-400">${escapeHtml(ep.readTime)}</span>
        </div>

        <h3 class="font-serif text-2xl sm:text-4xl text-cream-50 leading-tight">${escapeHtml(ep.title)}</h3>
        <p class="text-sm sm:text-base text-cream-300 leading-relaxed max-w-2xl">${escapeHtml(ep.excerpt)}</p>

        ${ep.quote ? `<blockquote class="border-l-2 border-copper-500 pl-4 font-serif italic text-cream-100/90 text-sm sm:text-base">“${escapeHtml(ep.quote)}”</blockquote>` : ""}

        ${ep.book ? `<p class="text-xs text-cream-400"><span class="text-copper-400 font-medium">Lectura base:</span> ${escapeHtml(ep.book)}</p>` : ""}

        <div class="flex flex-wrap items-center gap-3 pt-2">
          <button type="button" onclick="openArticleModal(${ep.id})" class="px-5 py-2.5 rounded-full bg-copper-500 hover:bg-copper-400 text-espresso-950 font-semibold text-xs sm:text-sm transition-colors">
            Leer ensayo completo
          </button>
          <button type="button" onclick="playEpisodeById(${ep.id}, 0, true)" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-copper-500/40 bg-espresso-950/60 hover:bg-copper-500/15 text-copper-400 text-xs sm:text-sm font-medium transition-colors">
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20" /></svg>
            <span>Escuchar (${formatTime(ep.durationSec)})</span>
          </button>
        </div>
      </div>

      ${cover ? `
      <div class="lg:col-span-5">
        <img src="${escapeHtml(cover)}" alt="${escapeHtml(ep.title)}" onerror="this.style.display='none'" class="w-full h-56 sm:h-72 object-cover rounded-xl border border-white/10 shadow-xl" />
      </div>` : ""}
    </div>
  `;
}

function renderBlogGrid() {
  const grid = document.getElementById("blog-grid");
  if (!grid) return;
  const featured = episodes.find(e => e.id === siteConfig.featuredEpisodeId) || episodes[0];
  const filtered = episodes.filter(ep => {
    if (activeCategory === "Todos") {
      return episodes.length <= 1 ? true : ep.id !== (featured ? featured.id : -1);
    }
    return ep.category === activeCategory;
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="md:col-span-2 p-8 rounded-2xl border border-white/10 bg-espresso-900/50 text-center text-sm text-cream-400">
        No hay artículos publicados en la categoría “${escapeHtml(activeCategory)}”.
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(ep => {
    const cover = sanitizeMediaUrl(ep.coverUrl);
    return `
      <article class="group rounded-2xl bg-espresso-900 border border-white/[0.08] hover:border-copper-500/40 p-6 flex flex-col justify-between transition-all duration-300 shadow-lg">
        <div>
          ${cover ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(ep.title)}" onerror="this.style.display='none'" class="w-full h-44 object-cover rounded-xl mb-4 border border-white/10" />` : ""}
          <div class="flex flex-wrap items-center gap-2 text-[11px] mb-3">
            <span class="text-copper-400 font-semibold">${escapeHtml(ep.number)}</span>
            <span class="text-cream-400">•</span>
            <span class="text-cream-300">${escapeHtml(ep.category)}</span>
            <span class="text-cream-400">•</span>
            <span class="text-cream-400">${escapeHtml(ep.readTime)}</span>
          </div>

          <h3 class="font-serif text-xl sm:text-2xl text-cream-50 group-hover:text-copper-400 transition-colors leading-snug">
            ${escapeHtml(ep.title)}
          </h3>
          <p class="text-xs sm:text-sm text-cream-300 mt-3 leading-relaxed">${escapeHtml(ep.excerpt)}</p>
          ${ep.book ? `<p class="text-[11px] text-cream-400 mt-3"><span class="text-copper-400/90">Libro:</span> ${escapeHtml(ep.book)}</p>` : ""}
        </div>

        <div class="mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
          <button type="button" onclick="openArticleModal(${ep.id})" class="text-xs font-medium text-cream-100 hover:text-copper-400 transition-colors">
            Leer artículo →
          </button>
          <button type="button" onclick="playEpisodeById(${ep.id}, 0, true)" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-copper-500/20 text-[11px] text-copper-400 transition-colors">
            <svg class="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20" /></svg>
            <span>${formatTime(ep.durationSec)}</span>
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function renderBookshelf() {
  const grid = document.getElementById("bookshelf-grid");
  if (!grid) return;
  grid.innerHTML = bookshelf.map(book => {
    const cover = sanitizeMediaUrl(book.coverUrl);
    return `
      <button
        type="button"
        onclick="openArticleModal(${Number(book.linkedEpisodeId) || 0})"
        class="group text-left rounded-2xl bg-espresso-900 border border-white/[0.08] hover:border-copper-500/45 p-5 transition-all duration-300 flex flex-col justify-between gap-4"
      >
        <div>
          ${cover ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(book.title)}" onerror="this.style.display='none'" class="w-full h-36 object-cover rounded-xl mb-3.5 border border-white/10" />` : ""}
          <div class="flex items-center justify-between text-[11px] text-copper-400 mb-2">
            <span>${escapeHtml(book.tag)}</span>
            <span class="text-cream-400">${escapeHtml(book.year)}</span>
          </div>
          <h4 class="font-serif text-lg text-cream-50 group-hover:text-copper-400 transition-colors leading-snug">${escapeHtml(book.title)}</h4>
          <p class="text-xs text-cream-400 mt-1">${escapeHtml(book.author)}</p>
          <p class="text-xs text-cream-300 mt-3 leading-relaxed">${escapeHtml(book.description)}</p>
        </div>
        <span class="text-[11px] text-copper-400/90 font-medium">Ir al capítulo →</span>
      </button>
    `;
  }).join("");
}

function renderModalComments(ep) {
  const list = document.getElementById("modal-comments-list");
  if (!list) return;
  if (!ep.comments || !ep.comments.length) {
    list.innerHTML = `<p class="text-xs text-cream-400 italic">Aún no hay notas en este capítulo. Sé el primero en compartir una reflexión.</p>`;
    return;
  }
  list.innerHTML = ep.comments.map(c => `
    <div class="p-3.5 rounded-xl bg-espresso-950 border border-white/[0.07]">
      <p class="text-xs font-medium text-copper-400 mb-1">${escapeHtml(c.author)}</p>
      <p class="text-xs sm:text-sm text-cream-200 leading-relaxed">${escapeHtml(c.text)}</p>
    </div>
  `).join("");
}

function openArticleModal(episodeId) {
  const ep = episodes.find(e => e.id === episodeId) || episodes[0];
  if (!ep) return;
  currentModalEpisodeId = ep.id;

  document.getElementById("modal-ep-badge").textContent = ep.number;
  document.getElementById("modal-category").textContent = ep.category;
  document.getElementById("modal-meta").textContent = `${ep.date} · ${ep.readTime} · ${formatTime(ep.durationSec)}`;
  document.getElementById("modal-title").textContent = ep.title;

  const listenBtn = document.getElementById("modal-listen-btn");
  listenBtn.onclick = () => {
    closeArticleModal();
    playEpisodeById(ep.id, 0, true);
  };

  const tsContainer = document.getElementById("modal-timestamps");
  if (ep.timestamps && ep.timestamps.length) {
    tsContainer.innerHTML = ep.timestamps.map(t => `
      <button
        type="button"
        onclick="closeArticleModal(); playEpisodeById(${ep.id}, ${Number(t.timeSec) || 0}, true);"
        class="px-3 py-1.5 rounded-full bg-espresso-900 hover:bg-copper-500/20 border border-white/10 hover:border-copper-500/45 text-[11px] text-cream-200 hover:text-copper-400 transition-colors"
      >
        ${escapeHtml(t.label)}
      </button>
    `).join("");
  } else {
    tsContainer.innerHTML = `<span class="text-xs text-cream-400">Sin marcadores aún.</span>`;
  }

  const cover = sanitizeMediaUrl(ep.coverUrl);
  const bodyParts = [];
  if (cover) {
    bodyParts.push(`<img src="${escapeHtml(cover)}" alt="${escapeHtml(ep.title)}" onerror="this.style.display='none'" class="w-full max-h-80 object-cover rounded-xl border border-white/10" />`);
  }
  if (ep.quote) {
    bodyParts.push(`<blockquote class="border-l-2 border-copper-500 pl-4 py-1 font-serif italic text-cream-100 text-lg">“${escapeHtml(ep.quote)}”</blockquote>`);
  }
  (ep.paragraphs || []).forEach(p => {
    bodyParts.push(`<p>${escapeHtml(p)}</p>`);
  });
  if (ep.book) {
    bodyParts.push(`<div class="p-4 rounded-xl bg-espresso-950/90 border border-copper-500/25 text-xs text-cream-300"><strong class="text-copper-400">Lectura recomendada en este episodio:</strong> ${escapeHtml(ep.book)}</div>`);
  }
  document.getElementById("modal-body").innerHTML = bodyParts.join("");

  renderModalComments(ep);

  const modal = document.getElementById("article-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeArticleModal() {
  const modal = document.getElementById("article-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
}

function openDrawer() {
  clearTimeout(drawerCloseTimer);
  const backdrop = document.getElementById("nav-drawer-backdrop");
  const drawer = document.getElementById("nav-drawer");
  if (!backdrop || !drawer) return;
  backdrop.classList.remove("hidden");
  requestAnimationFrame(() => {
    backdrop.classList.remove("opacity-0");
    drawer.classList.remove("translate-x-full");
  });
}

function closeDrawer() {
  clearTimeout(drawerCloseTimer);
  const backdrop = document.getElementById("nav-drawer-backdrop");
  const drawer = document.getElementById("nav-drawer");
  if (!backdrop || !drawer) return;
  backdrop.classList.add("opacity-0");
  drawer.classList.add("translate-x-full");
  drawerCloseTimer = setTimeout(() => {
    backdrop.classList.add("hidden");
  }, 280);
}

function handleScrollMiniPlayer() {
  const hero = document.getElementById("hero-player");
  const mini = document.getElementById("mini-player");
  if (!hero || !mini) return;
  const threshold = Math.max(320, hero.offsetHeight * 0.72);
  const shouldShow = window.scrollY > threshold;
  mini.classList.toggle("translate-y-24", !shouldShow);
  mini.classList.toggle("opacity-0", !shouldShow);
  mini.classList.toggle("pointer-events-none", !shouldShow);
}
