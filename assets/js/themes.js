const THEME_COLORS = {
  obsidian: '#090d12',
  arctic: '#f3f6fa',
  luxe: '#f0e9df',
  neo: '#0d0a17'
};

export function initThemes() {
  const inputs = [...document.querySelectorAll('input[name="site-theme"]')];
  if (!inputs.length) return;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const valid = new Set(Object.keys(THEME_COLORS));

  const apply = (theme) => {
    const next = valid.has(theme) ? theme : 'obsidian';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('volt-theme', next);
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    const radio = document.querySelector(`#theme-${next}`);
    if (radio) radio.checked = true;
    if (metaTheme) metaTheme.setAttribute('content', THEME_COLORS[next]);
  };

  let saved = 'obsidian';
  try {
    saved = localStorage.getItem('volt-theme') || 'obsidian';
  } catch {
    saved = 'obsidian';
  }
  apply(saved);

  inputs.forEach((input) => {
    input.addEventListener('change', () => {
      if (input.checked) apply(input.value);
    });
  });
}
