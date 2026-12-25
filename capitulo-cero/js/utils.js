// -----------------------------------------------------------------------
// 3. HELPER FUNCTIONS
// -----------------------------------------------------------------------
function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseDurationToSeconds(str) {
  if (!str) return 600;
  const parts = String(str).trim().split(':').map(n => parseInt(n, 10));
  if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
    return Math.max(10, parts[0] * 60 + parts[1]);
  }
  if (parts.length === 3 && parts.every(n => !isNaN(n))) {
    return Math.max(10, parts[0] * 3600 + parts[1] * 60 + parts[2]);
  }
  return 600;
}

function hexToRgb(hex) {
  const clean = String(hex || '#df7e26').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

function shadeRgb({ r, g, b }, factor) {
  const clamp = v => Math.min(255, Math.max(0, Math.round(v)));
  if (factor >= 0) {
    return {
      r: clamp(r + (255 - r) * factor),
      g: clamp(g + (255 - g) * factor),
      b: clamp(b + (255 - b) * factor)
    };
  }
  return {
    r: clamp(r * (1 + factor)),
    g: clamp(g * (1 + factor)),
    b: clamp(b * (1 + factor))
  };
}

function rgbToTriplet({ r, g, b }) {
  return `${r} ${g} ${b}`;
}

function formatTime(totalSeconds) {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatBytes(byteLength) {
  if (byteLength < 1024) return `${byteLength} B`;
  return `${(byteLength / 1024).toFixed(1)} KB`;
}

function showToast(message) {
  const toast = document.getElementById('toast-banner');
  const toastMsg = document.getElementById('toast-message');
  toastMsg.textContent = message;
  toast.classList.remove('-translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  clearTimeout(window.__toastTimeout);
  window.__toastTimeout = setTimeout(() => {
    toast.classList.add('-translate-y-20', 'opacity-0');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }, 2800);
}

function copyTextToClipboard(text, successMsg, fallbackMsg) {
  const tempArea = document.createElement('textarea');
  tempArea.value = text;
  tempArea.setAttribute('readonly', '');
  tempArea.style.position = 'fixed';
  tempArea.style.top = '-9999px';
  tempArea.style.left = '-9999px';
  document.body.appendChild(tempArea);
  tempArea.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch (e) {
    showToast(fallbackMsg);
  }
  document.body.removeChild(tempArea);
}

function copyShareLink() {
  copyTextToClipboard(
    window.location.href,
    'Enlace de Capítulo Cero copiado al portapapeles',
    'Comparte Capítulo Cero con tus amigos lectores'
  );
}
