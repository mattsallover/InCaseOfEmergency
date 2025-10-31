/* Minimal client-side PIN gate using SHA-256 digest comparison. */

/* global ALLOWED_CODE_HASHES */

async function sha256Hex(input) {
  const enc = new TextEncoder();
  const data = enc.encode(input);
  const digest = await crypto.subtle.digest('SHA-256', data);
  const bytes = new Uint8Array(digest);
  let hex = '';
  for (let i = 0; i < bytes.length; i++) {
    const h = bytes[i].toString(16).padStart(2, '0');
    hex += h;
  }
  return hex;
}

function revealContent() {
  const gate = document.getElementById('gate');
  const content = document.getElementById('content');
  content.hidden = false;
  gate.style.display = 'none';
}

async function handleUnlock(event) {
  event.preventDefault();
  const input = document.getElementById('code');
  const error = document.getElementById('gate-error');
  const code = (input.value || '').replace(/\D/g, '').slice(0, 4);
  input.value = code; // reflect sanitized value

  if (!/^\d{4}$/.test(code)) {
    error.textContent = 'Enter a 4-digit code.';
    error.hidden = false;
    return;
  }

  const hash = await sha256Hex(code);
  const ok = (ALLOWED_CODE_HASHES || []).includes(hash);
  if (ok) {
    sessionStorage.setItem('ice_unlocked', '1');
    revealContent();
  } else {
    error.textContent = 'Incorrect code. Try again.';
    error.hidden = false;
  }
}

function restoreIfUnlocked() {
  if (sessionStorage.getItem('ice_unlocked') === '1') {
    revealContent();
  }
}

function setup() {
  restoreIfUnlocked();
  const form = document.getElementById('gate-form');
  form.addEventListener('submit', handleUnlock);
  const printBtn = document.getElementById('print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}

document.addEventListener('DOMContentLoaded', setup);


