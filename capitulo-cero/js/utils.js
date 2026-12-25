// -----------------------------------------------------------------------
// 3. UTILITY & FORMATTING HELPERS
// -----------------------------------------------------------------------
function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeMediaUrl(url) {
  const trimmed = String(url ?? "").trim();
  if (!trimmed) return "";
  if (/^(https?:\/\/|blob:|data:image\/|\.{0,2}\/)/i.test(trimmed)) {
    return trimmed;
  }
  return "";
}

function normalizeHex(hex, fallback = "#df7e26") {
  const clean = String(hex ?? "").trim().replace("#", "");
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    return "#" + clean.split("").map(c => c + c).join("");
  }
  if (/^[0-9a-f]{6}$/i.test(clean)) {
    return "#" + clean.toLowerCase();
  }
  return fallback;
}

function adjustHexColor(hex, delta) {
  const norm = normalizeHex(hex).slice(1);
  const r = Math.max(0, Math.min(255, parseInt(norm.slice(0, 2), 16) + delta));
  const g = Math.max(0, Math.min(255, parseInt(norm.slice(2, 4), 16) + delta));
  const b = Math.max(0, Math.min(255, parseInt(norm.slice(4, 6), 16) + delta));
  return "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("");
}

function hexToRgbTriplet(hex, fallback = "223 126 38") {
  const norm = normalizeHex(hex, "").slice(1);
  if (norm.length !== 6) return fallback;
  const r = parseInt(norm.slice(0, 2), 16);
  const g = parseInt(norm.slice(2, 4), 16);
  const b = parseInt(norm.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

function formatTime(totalSec) {
  const safe = Math.max(0, Math.floor(Number(totalSec) || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function parseDurationToSeconds(text) {
  const parts = String(text ?? "").trim().split(":").map(n => parseInt(n, 10));
  if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
    return Math.max(0, parts[0] * 60 + parts[1]);
  }
  if (parts.length === 3 && parts.every(n => !isNaN(n))) {
    return Math.max(0, parts[0] * 3600 + parts[1] * 60 + parts[2]);
  }
  const single = parseInt(String(text ?? ""), 10);
  return isNaN(single) ? 900 : Math.max(0, single);
}

function formatBytes(bytes) {
  const safe = Math.max(0, Number(bytes) || 0);
  if (safe < 1024) return `${safe} B`;
  const kb = safe / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function showToast(message) {
  const banner = document.getElementById("toast-banner");
  const msgEl = document.getElementById("toast-message");
  if (!banner || !msgEl) return;
  msgEl.textContent = message;
  banner.classList.remove("-translate-y-20", "opacity-0");
  banner.classList.add("translate-y-0", "opacity-100");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    banner.classList.add("-translate-y-20", "opacity-0");
    banner.classList.remove("translate-y-0", "opacity-100");
  }, 2900);
}

function copyTextToClipboard(text, successMessage, fallbackMessage) {
  try {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(temp);
    showToast(ok ? successMessage : fallbackMessage);
  } catch (e) {
    showToast(fallbackMessage);
  }
}

function copyShareLink() {
  copyTextToClipboard(
    window.location.href,
    "Enlace de Capítulo Cero copiado al portapapeles",
    "Comparte Capítulo Cero con tus amigos lectores"
  );
}

function encodeAccessKey(rawKey) {
  try {
    return btoa(unescape(encodeURIComponent(String(rawKey ?? ""))));
  } catch (e) {
    return String(rawKey ?? "");
  }
}
