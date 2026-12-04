// Colour modes: light -> dark -> amoled -> light.
const mode = document.getElementById('mode');

function applyMode(theme) {
  const root = document.documentElement;
  const dark = theme === 'dark' || theme === 'amoled';
  root.toggleAttribute('data-dark-mode', dark);
  root.toggleAttribute('data-amoled', theme === 'amoled');
  root.setAttribute('data-bs-theme', dark ? 'dark' : 'light');
  try { localStorage.setItem('theme', theme); } catch (e) { /* ignore */ }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'amoled' ? '#000000' : (dark ? '#1a0f2e' : '#c81d8a'));
}

function currentMode() {
  let theme = null;
  try { theme = localStorage.getItem('theme'); } catch (e) { /* ignore */ }
  return theme === 'dark' || theme === 'amoled' ? theme : 'light';
}

if (mode !== null) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
    // Follow the system only between light and dark; keep an explicit AMOLED choice.
    if (currentMode() !== 'amoled') applyMode(event.matches ? 'dark' : 'light');
  });

  mode.addEventListener('click', () => {
    const next = { light: 'dark', dark: 'amoled', amoled: 'light' };
    applyMode(next[currentMode()]);
  });

  applyMode(currentMode());
}
