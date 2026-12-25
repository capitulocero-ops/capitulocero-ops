// -----------------------------------------------------------------------
// 4. WARM AMBIENT STUDIO SOUND ENGINE & PLAYER CONTROLS
// -----------------------------------------------------------------------
function startAmbientAudio() {
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
      ambientGain = audioCtx.createGain();
      ambientGain.gain.setValueAtTime(0.001, audioCtx.currentTime);

      // Lowpass filter for warm intimate podcast-room tone
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(360, audioCtx.currentTime);

      osc1 = audioCtx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(174.61, audioCtx.currentTime); // F3 warm harmonic

      osc2 = audioCtx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(220.0, audioCtx.currentTime); // A3 soft fifth/third warmth

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(ambientGain);
      ambientGain.connect(audioCtx.destination);

      osc1.start();
      osc2.start();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    ambientGain.gain.cancelScheduledValues(audioCtx.currentTime);
    ambientGain.gain.exponentialRampToValueAtTime(0.035, audioCtx.currentTime + 0.8);
  } catch (err) {
    // Fallback silently if audio context is blocked
  }
}

function stopAmbientAudio() {
  try {
    if (audioCtx && ambientGain) {
      ambientGain.gain.cancelScheduledValues(audioCtx.currentTime);
      ambientGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4);
    }
  } catch (err) {
    // Ignore
  }
}

function updatePlayerUI() {
  const ep = episodes[currentEpisodeIndex];
  if (!ep) return;
  const pct = Math.min(100, Math.max(0, (currentSeconds / ep.durationSec) * 100));

  // Update Hero Player
  document.getElementById('hero-progress-fill').style.width = `${pct}%`;
  document.getElementById('hero-scrubber-thumb').style.left = `${pct}%`;
  document.getElementById('hero-current-time').textContent = formatTime(currentSeconds);
  document.getElementById('hero-total-time').textContent = formatTime(ep.durationSec);
  document.getElementById('hero-episode-label').textContent = ep.shortLabel;

  const scrubber = document.getElementById('hero-scrubber');
  scrubber.setAttribute('aria-valuemax', ep.durationSec);
  scrubber.setAttribute('aria-valuenow', Math.floor(currentSeconds));

  // Update Mini Player
  document.getElementById('mini-title').textContent = ep.shortLabel;
  document.getElementById('mini-current-time').textContent = formatTime(currentSeconds);
  document.getElementById('mini-total-time').textContent = formatTime(ep.durationSec);
}

function syncPlayPauseIcons(activeState) {
  const iconPause = document.getElementById('icon-pause');
  const iconPlay = document.getElementById('icon-play');
  const miniPause = document.getElementById('mini-icon-pause');
  const miniPlay = document.getElementById('mini-icon-play');
  const ringBtn = document.getElementById('btn-play-pause');

  if (activeState) {
    iconPause.classList.remove('hidden');
    iconPlay.classList.add('hidden');
    miniPause.classList.remove('hidden');
    miniPlay.classList.add('hidden');
    ringBtn.classList.add('play-ring-active');
  } else {
    iconPause.classList.add('hidden');
    iconPlay.classList.remove('hidden');
    miniPause.classList.add('hidden');
    miniPlay.classList.remove('hidden');
    ringBtn.classList.remove('play-ring-active');
  }
}

function getRealAudioEl() {
  return document.getElementById('real-audio-player');
}

function togglePlayback() {
  const ep = episodes[currentEpisodeIndex];
  if (!ep) return;
  const realAudio = getRealAudioEl();
  isPlaying = !isPlaying;
  syncPlayPauseIcons(isPlaying);

  if (isPlaying) {
    clearInterval(timerInterval);
    if (ep.audioUrl) {
      stopAmbientAudio();
      if (realAudio.getAttribute('data-loaded-url') !== ep.audioUrl) {
        realAudio.src = ep.audioUrl;
        realAudio.setAttribute('data-loaded-url', ep.audioUrl);
      }
      try {
        if (Math.abs(realAudio.currentTime - currentSeconds) > 1.5 && isFinite(currentSeconds)) {
          realAudio.currentTime = currentSeconds;
        }
      } catch (e) {}
      realAudio.play().catch(() => {
        showToast('No se pudo reproducir el audio; revisa el archivo o URL');
        isPlaying = false;
        syncPlayPauseIcons(false);
      });
    } else {
      realAudio.pause();
      startAmbientAudio();
      timerInterval = setInterval(() => {
        const activeEp = episodes[currentEpisodeIndex];
        if (!activeEp) return;
        if (currentSeconds < activeEp.durationSec) {
          currentSeconds += 1;
          updatePlayerUI();
        } else if (isRepeat) {
          currentSeconds = 0;
          updatePlayerUI();
        } else {
          nextEpisode();
        }
      }, 1000);
    }
  } else {
    realAudio.pause();
    stopAmbientAudio();
    clearInterval(timerInterval);
  }
}

function selectEpisodeAndPlay(indexOrId, seekSeconds = null, byId = false) {
  let targetIdx = indexOrId;
  if (byId) {
    targetIdx = episodes.findIndex(e => e.id === indexOrId);
  }
  if (targetIdx < 0 || targetIdx >= episodes.length) targetIdx = 0;

  const realAudio = getRealAudioEl();
  realAudio.pause();
  clearInterval(timerInterval);

  currentEpisodeIndex = targetIdx;
  const ep = episodes[currentEpisodeIndex];
  currentSeconds = seekSeconds !== null ? seekSeconds : 0;

  if (ep.audioUrl) {
    realAudio.src = ep.audioUrl;
    realAudio.setAttribute('data-loaded-url', ep.audioUrl);
    realAudio.currentTime = 0;
  }

  updatePlayerUI();
  isPlaying = false;
  togglePlayback();
  showToast(`Reproduciendo ${ep.shortLabel}`);
}

function prevEpisode() {
  const nextIdx = (currentEpisodeIndex - 1 + episodes.length) % episodes.length;
  selectEpisodeAndPlay(nextIdx, 0);
}

function nextEpisode() {
  let nextIdx;
  if (isShuffle && episodes.length > 1) {
    do {
      nextIdx = Math.floor(Math.random() * episodes.length);
    } while (nextIdx === currentEpisodeIndex);
  } else {
    nextIdx = (currentEpisodeIndex + 1) % episodes.length;
  }
  selectEpisodeAndPlay(nextIdx, 0);
}

function handleScrub(clientX) {
  const scrubber = document.getElementById('hero-scrubber');
  const rect = scrubber.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  const ep = episodes[currentEpisodeIndex];
  if (!ep) return;
  currentSeconds = Math.floor(ratio * ep.durationSec);
  const realAudio = getRealAudioEl();
  if (ep.audioUrl && realAudio.readyState >= 1) {
    try { realAudio.currentTime = currentSeconds; } catch (e) {}
  }
  updatePlayerUI();
}

function initScrubberEvents() {
  const scrubber = document.getElementById('hero-scrubber');
  let dragging = false;

  scrubber.addEventListener('mousedown', (e) => {
    dragging = true;
    handleScrub(e.clientX);
  });
  window.addEventListener('mousemove', (e) => {
    if (dragging) handleScrub(e.clientX);
  });
  window.addEventListener('mouseup', () => {
    dragging = false;
  });

  scrubber.addEventListener('touchstart', (e) => {
    dragging = true;
    if (e.touches[0]) handleScrub(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (dragging && e.touches[0]) handleScrub(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener('touchend', () => {
    dragging = false;
  });
}
