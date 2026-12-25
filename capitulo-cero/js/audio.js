// -----------------------------------------------------------------------
// 4. AUDIO ENGINE (REAL MP3/WAV + WARM AMBIENT SYNTH FALLBACK) & SCRUBBER
// -----------------------------------------------------------------------
const realAudio = document.getElementById("real-audio-player");
let audioCtx = null;
let ambientNodes = null;
let loadedAudioSrc = "";

function ensureAudioContext() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function startAmbientSound() {
  try {
    const ctx = ensureAudioContext();
    if (!ctx || ambientNodes) return;

    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 380;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = "sine";
    osc2.type = "triangle";
    osc1.frequency.value = 110;
    osc2.frequency.value = 164.81;

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.018, ctx.currentTime + 0.6);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start();
    osc2.start();
    ambientNodes = { osc1, osc2, gain };
  } catch (e) {
    ambientNodes = null;
  }
}

function stopAmbientSound() {
  if (!ambientNodes) return;
  try {
    const { osc1, osc2, gain } = ambientNodes;
    if (audioCtx) {
      gain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.08);
      setTimeout(() => {
        try { osc1.stop(); osc2.stop(); } catch (err) {}
      }, 180);
    } else {
      osc1.stop();
      osc2.stop();
    }
  } catch (e) {}
  ambientNodes = null;
}

function syncEpisodeAudioSource(ep) {
  if (!realAudio) return;
  const src = ep && ep.audioUrl ? String(ep.audioUrl).trim() : "";
  if (!src) {
    realAudio.pause();
    if (loadedAudioSrc) {
      realAudio.removeAttribute("src");
      realAudio.load();
      loadedAudioSrc = "";
    }
    return;
  }
  if (loadedAudioSrc !== src) {
    stopAmbientSound();
    realAudio.src = src;
    realAudio.currentTime = Math.min(currentSeconds, ep.durationSec || currentSeconds);
    loadedAudioSrc = src;
  }
}

function startProgressTicker() {
  clearInterval(playbackTimer);
  playbackTimer = setInterval(() => {
    if (!isPlaying || isScrubbing) return;
    const ep = episodes[currentEpisodeIndex];
    if (!ep) return;
    if (ep.audioUrl) return; // HTML5 audio timeupdate drives progress for real files

    currentSeconds += 1;
    if (currentSeconds >= ep.durationSec) {
      if (isRepeat) {
        currentSeconds = 0;
      } else {
        nextEpisode();
        return;
      }
    }
    updatePlayerUI();
  }, 1000);
}

function updatePlayerUI() {
  const ep = episodes[currentEpisodeIndex];
  if (!ep) return;

  const total = Math.max(1, Number(ep.durationSec) || 1);
  const safeCurrent = Math.max(0, Math.min(total, Number(currentSeconds) || 0));
  currentSeconds = safeCurrent;
  const pct = Math.max(0, Math.min(100, (safeCurrent / total) * 100));

  const setTxt = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };

  setTxt("hero-episode-label", ep.shortLabel || `${ep.number} · ${ep.title}`);
  setTxt("mini-title", ep.shortLabel || `${ep.number} · ${ep.title}`);
  setTxt("hero-current-time", formatTime(safeCurrent));
  setTxt("hero-total-time", formatTime(total));
  setTxt("mini-current-time", formatTime(safeCurrent));
  setTxt("mini-total-time", formatTime(total));

  const fill = document.getElementById("hero-progress-fill");
  const thumb = document.getElementById("hero-scrubber-thumb");
  const scrubber = document.getElementById("hero-scrubber");
  if (fill) fill.style.width = `${pct.toFixed(2)}%`;
  if (thumb) thumb.style.left = `${pct.toFixed(2)}%`;
  if (scrubber) {
    scrubber.setAttribute("aria-valuemax", String(Math.floor(total)));
    scrubber.setAttribute("aria-valuenow", String(Math.floor(safeCurrent)));
  }

  const iconPause = document.getElementById("icon-pause");
  const iconPlay = document.getElementById("icon-play");
  const miniPause = document.getElementById("mini-icon-pause");
  const miniPlay = document.getElementById("mini-icon-play");
  const heroPlayBtn = document.getElementById("btn-play-pause");

  if (iconPause) iconPause.classList.toggle("hidden", !isPlaying);
  if (iconPlay) iconPlay.classList.toggle("hidden", isPlaying);
  if (miniPause) miniPause.classList.toggle("hidden", !isPlaying);
  if (miniPlay) miniPlay.classList.toggle("hidden", isPlaying);
  if (heroPlayBtn) heroPlayBtn.classList.toggle("play-ring-active", isPlaying && isAudioActive);
}

function togglePlayback() {
  const ep = episodes[currentEpisodeIndex];
  if (!ep) return;

  isPlaying = !isPlaying;
  syncEpisodeAudioSource(ep);

  if (isPlaying) {
    isAudioActive = true;
    if (ep.audioUrl && realAudio) {
      stopAmbientSound();
      realAudio.currentTime = Math.min(currentSeconds, ep.durationSec || currentSeconds);
      realAudio.play().catch(() => {
        showToast("Haz clic de nuevo para permitir la reproducción de audio");
      });
    } else {
      startAmbientSound();
    }
    startProgressTicker();
    showToast(`Reproduciendo ${ep.number}`);
  } else {
    if (realAudio) realAudio.pause();
    stopAmbientSound();
    clearInterval(playbackTimer);
    showToast("Reproducción en pausa");
  }
  updatePlayerUI();
}

function playEpisodeById(episodeId, startSec = null, scrollToHero = false) {
  const idx = episodes.findIndex(e => e.id === episodeId);
  if (idx === -1) return;
  currentEpisodeIndex = idx;
  const ep = episodes[idx];
  currentSeconds = startSec !== null
    ? Math.max(0, Math.min(ep.durationSec || startSec, startSec))
    : 0;
  isPlaying = true;
  isAudioActive = true;

  syncEpisodeAudioSource(ep);
  if (ep.audioUrl && realAudio) {
    stopAmbientSound();
    realAudio.currentTime = currentSeconds;
    realAudio.play().catch(() => {});
  } else {
    startAmbientSound();
  }
  startProgressTicker();
  updatePlayerUI();

  if (scrollToHero) {
    const hero = document.getElementById("hero-player");
    if (hero) hero.scrollIntoView({ behavior: "smooth" });
  }
  showToast(`${ep.number} · ${formatTime(currentSeconds)}`);
}

function seekToSeconds(sec) {
  const ep = episodes[currentEpisodeIndex];
  if (!ep) return;
  const total = Math.max(1, Number(ep.durationSec) || 1);
  currentSeconds = Math.max(0, Math.min(total, Math.floor(sec)));
  if (ep.audioUrl && realAudio && isFinite(realAudio.duration)) {
    realAudio.currentTime = currentSeconds;
  }
  updatePlayerUI();
}

function prevEpisode() {
  if (!episodes.length) return;
  if (currentSeconds > 8) {
    seekToSeconds(0);
    return;
  }
  if (isShuffle && episodes.length > 1) {
    let next = currentEpisodeIndex;
    while (next === currentEpisodeIndex) {
      next = Math.floor(Math.random() * episodes.length);
    }
    currentEpisodeIndex = next;
  } else {
    currentEpisodeIndex = (currentEpisodeIndex - 1 + episodes.length) % episodes.length;
  }
  const ep = episodes[currentEpisodeIndex];
  currentSeconds = 0;
  syncEpisodeAudioSource(ep);
  if (isPlaying && isAudioActive && ep.audioUrl && realAudio) {
    realAudio.play().catch(() => {});
  }
  updatePlayerUI();
  showToast(`${ep.number} seleccionado`);
}

function nextEpisode() {
  if (!episodes.length) return;
  if (isShuffle && episodes.length > 1) {
    let next = currentEpisodeIndex;
    while (next === currentEpisodeIndex) {
      next = Math.floor(Math.random() * episodes.length);
    }
    currentEpisodeIndex = next;
  } else {
    currentEpisodeIndex = (currentEpisodeIndex + 1) % episodes.length;
  }
  const ep = episodes[currentEpisodeIndex];
  currentSeconds = 0;
  syncEpisodeAudioSource(ep);
  if (isPlaying && isAudioActive && ep.audioUrl && realAudio) {
    realAudio.play().catch(() => {});
  }
  updatePlayerUI();
  showToast(`${ep.number} seleccionado`);
}

function initScrubberEvents() {
  const scrubber = document.getElementById("hero-scrubber");
  if (!scrubber) return;

  const calcSecondsFromClientX = (clientX) => {
    const ep = episodes[currentEpisodeIndex];
    if (!ep) return 0;
    const rect = scrubber.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return ratio * (Number(ep.durationSec) || 1);
  };

  const startScrub = (clientX) => {
    isScrubbing = true;
    seekToSeconds(calcSecondsFromClientX(clientX));
  };

  const moveScrub = (clientX) => {
    if (!isScrubbing) return;
    seekToSeconds(calcSecondsFromClientX(clientX));
  };

  const endScrub = () => {
    isScrubbing = false;
  };

  scrubber.addEventListener("mousedown", (e) => {
    e.preventDefault();
    startScrub(e.clientX);
  });
  window.addEventListener("mousemove", (e) => moveScrub(e.clientX));
  window.addEventListener("mouseup", endScrub);

  scrubber.addEventListener("touchstart", (e) => {
    if (e.touches.length) startScrub(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener("touchmove", (e) => {
    if (isScrubbing && e.touches.length) moveScrub(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener("touchend", endScrub);

  scrubber.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      seekToSeconds(currentSeconds - 10);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      seekToSeconds(currentSeconds + 10);
    }
  });
}
