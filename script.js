// Shared by every page. Each feature checks that its elements exist first.

// ---------- Light / dark theme ----------
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const deviceDark = window.matchMedia('(prefers-color-scheme: dark)');

function readSavedTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch (e) {
    return null;
  }
}

function showTheme(theme) {
  root.dataset.theme = theme;
  if (themeToggle) {
    const next = theme === 'dark' ? 'light' : 'dark';
    themeToggle.setAttribute('aria-label', `Switch to ${next} theme`);
  }
}

function deviceTheme() {
  return deviceDark.matches ? 'dark' : 'light';
}

showTheme(readSavedTheme() || deviceTheme());

// Follow the device setting until the visitor makes their own choice
deviceDark.addEventListener('change', () => {
  if (!readSavedTheme()) showTheme(deviceTheme());
});

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    showTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch (e) {}
  });
}

// ---------- Phone menu ----------
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

if (menuToggle && siteNav) {
  const setMenu = (open) => {
    siteNav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  };
  const isOpen = () => siteNav.classList.contains('open');

  menuToggle.addEventListener('click', () => setMenu(!isOpen()));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (isOpen() && !event.target.closest('.site-header')) setMenu(false);
  });
}

// ---------- Copy email ----------
const copyButton = document.getElementById('copyEmail');
const emailLink = document.getElementById('email');
const copyStatus = document.getElementById('copyStatus');

if (copyButton && emailLink && navigator.clipboard) {
  let resetTimer;
  copyButton.hidden = false;

  copyButton.addEventListener('click', async () => {
    let message = 'Copied';
    try {
      await navigator.clipboard.writeText(emailLink.textContent.trim());
    } catch (e) {
      message = "Couldn't copy";
    }
    copyButton.textContent = message;
    if (copyStatus) copyStatus.textContent = message;

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyButton.textContent = 'Copy email';
      if (copyStatus) copyStatus.textContent = '';
    }, 2000);
  });
}

// ---------- Project filter ----------
const filterButtons = document.querySelectorAll('[data-filter]');
const categories = document.querySelectorAll('.category');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const chosen = button.dataset.filter;
    filterButtons.forEach((other) => {
      other.setAttribute('aria-pressed', String(other === button));
    });
    categories.forEach((category) => {
      category.hidden = chosen !== 'all' && category.id !== chosen;
    });
  });
});
