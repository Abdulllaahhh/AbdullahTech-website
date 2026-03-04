// ══════════════════════════════════════
//   LANGUAGE SYSTEM
// ══════════════════════════════════════

let currentLang = 'en';

function setLang(lang) {
  currentLang = lang;

  // Hide the popup
  const overlay = document.getElementById('langOverlay');
  overlay.classList.add('hidden');
  setTimeout(() => { overlay.style.display = 'none'; }, 400);

  // Apply the language
  applyLanguage(lang);
}

function toggleLang() {
  const newLang = currentLang === 'en' ? 'ku' : 'en';
  currentLang = newLang;
  applyLanguage(newLang);
}

function applyLanguage(lang) {
  const html = document.documentElement;

  if (lang === 'ku') {
    html.setAttribute('lang', 'ku');
    html.setAttribute('dir', 'rtl');
    document.getElementById('langToggleText').textContent = '🌐 EN';
  } else {
    html.setAttribute('lang', 'en');
    html.setAttribute('dir', 'ltr');
    document.getElementById('langToggleText').textContent = '🌐 KU';
  }

  // Translate all elements with data-en / data-ku attributes
  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute('data-' + lang);
    if (text !== null && text !== '') {
      el.textContent = text;
    }
  });

  // Handle elements that contain child elements (like spans with class gold)
  // For those, we skip overwriting innerHTML — only translate text nodes
  // The above handles simple text nodes fine.
}

// ══════════════════════════════════════
//   CUSTOM CURSOR
// ══════════════════════════════════════
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  setTimeout(() => {
    ring.style.left = e.clientX + 'px';
    ring.style.top = e.clientY + 'px';
  }, 80);
});

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width = '60px';
    ring.style.height = '60px';
    ring.style.opacity = '0.3';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width = '36px';
    ring.style.height = '36px';
    ring.style.opacity = '0.6';
  });
});

// ══════════════════════════════════════
//   REVEAL ON SCROLL
// ══════════════════════════════════════
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
