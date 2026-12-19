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

// Menú desplegable: se abre al pulsar (y al pasar el ratón en pantallas con puntero) y se cierra al salir, con Escape o al elegir.
(() => {
  const dds = [...document.querySelectorAll('.dd')];
  const cerrar = (x) => dds.forEach(d => { if (d !== x) { d.removeAttribute('data-open'); d.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); } });
  const abrir = d => { cerrar(d); d.setAttribute('data-open', ''); d.querySelector('.dd-btn').setAttribute('aria-expanded', 'true'); };
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  dds.forEach(d => {
    d.querySelector('.dd-btn').addEventListener('click', () => d.hasAttribute('data-open') ? cerrar() : abrir(d));
    d.addEventListener('mouseenter', () => hover.matches && abrir(d));
    d.addEventListener('mouseleave', () => hover.matches && cerrar());
    d.querySelectorAll('a').forEach(a => a.addEventListener('click', () => cerrar()));
    d.addEventListener('focusout', e => { if (!d.contains(e.relatedTarget)) { d.removeAttribute('data-open'); d.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); } });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.dd')) cerrar(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const d = document.querySelector('.dd[data-open]'); cerrar(); d?.querySelector('.dd-btn').focus(); } });
})();
