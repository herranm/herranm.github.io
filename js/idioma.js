// Cambio de idioma ES / EN, recordado entre páginas.
{
  const root = document.documentElement;
  const setLang = l => {
    root.dataset.lang = l; root.lang = l;
    document.querySelectorAll('.langs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === l));
    try { localStorage.setItem('lang', l); } catch(e) {}
  };
  document.querySelectorAll('.langs button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.set)));
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch(e) {}
  setLang(saved === 'en' ? 'en' : 'es');
}

// Al imprimir, abre los desplegables (resúmenes, lista completa de ponencias) y luego los deja como estaban.
(() => {
  let abiertos = [];
  addEventListener('beforeprint', () => {
    abiertos = [...document.querySelectorAll('details:not([open])')];
    abiertos.forEach(d => d.open = true);
  });
  addEventListener('afterprint', () => abiertos.forEach(d => d.open = false));
})();
