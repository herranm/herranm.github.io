// Aviso de cookies y Google Analytics: solo se carga si el visitante acepta.
(() => {
  const ID = 'G-GRKS2QD5EW', KEY = 'cookies-analytics';
  const cargar = () => {
    if (window.gtag) return;
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID);
  };
  const aviso = () => {
    if (document.getElementById('cookies')) return;
    const d = document.createElement('div');
    d.id = 'cookies'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookies');
    d.innerHTML = `<p><span lang="es">Uso Google Analytics, que emplea cookies, para saber cuántas personas visitan esta web y desde dónde llegan. ¿Lo permites? <a href="/privacidad/">Más información</a></span><span lang="en">I use Google Analytics, which sets cookies, to learn how many people visit this site and where they come from. Do you allow it? <a href="/privacidad/">Learn more</a></span></p>
      <div><button data-c="no"><span lang="es">Rechazar</span><span lang="en">Decline</span></button><button data-c="si" class="ok"><span lang="es">Aceptar</span><span lang="en">Accept</span></button></div>`;
    d.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const v = b.dataset.c;
      try { localStorage.setItem(KEY, v); } catch (_) {}
      d.remove();
      if (v === 'si') cargar();
    });
    document.body.appendChild(d);
  };
  let v = null; try { v = localStorage.getItem(KEY); } catch (_) {}
  if (v === 'si') cargar(); else if (v !== 'no') aviso();
  // Enlace del pie para cambiar de opinión
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-cookies]')) return;
    e.preventDefault();
    try { localStorage.removeItem(KEY); } catch (_) {}
    if (v === 'si') { location.reload(); return; }
    aviso();
  });
})();
