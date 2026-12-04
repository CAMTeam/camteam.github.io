// Colour modes: light, dark, amoled (dark with a pure black background).
const globalDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
let localMode = null;
try { localMode = localStorage.getItem('theme'); } catch (e) { /* storage unavailable */ }

if (localMode === null && globalDark) {
  localMode = 'dark';
  try { localStorage.setItem('theme', 'dark'); } catch (e) { /* ignore */ }
}

if (localMode === 'dark' || localMode === 'amoled') {
  document.documentElement.setAttribute('data-dark-mode', '');
  document.documentElement.setAttribute('data-bs-theme', 'dark');
}

if (localMode === 'amoled') {
  document.documentElement.setAttribute('data-amoled', '');
}
