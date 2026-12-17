// Entradas del blog, de la más reciente a la más antigua.
// Para añadir una: crea su carpeta en blog/ y añade aquí un objeto al principio de la lista.
window.ENTRADAS = [
  {
    url: "blog/cavia-museo-del-prado/",
    fecha: {es: "24 de abril de 2022", en: "April 24, 2022"},
    titulo: "El día que Cavia salvó el Museo del Prado",
    resumen: "En noviembre de 1891, mucho antes que Orson Welles, Mariano de Cavia incendió el Prado desde las páginas de <em>El Liberal</em>. Un fuego de mentira para evitar uno de verdad.",
    img: "img/blog/cavia-tarjeta.jpg"
  }
];

// Pinta las tarjetas de las entradas. base: ruta hasta la raíz del sitio ("" o "../").
window.pintarEntradas = (el, base, n) => {
  el.innerHTML = window.ENTRADAS.slice(0, n).map(e => `
    <a class="post" href="${base}${e.url}"><div class="art"><img src="${base}${e.img}" alt="" loading="lazy"></div>
    <time><span lang="es">${e.fecha.es}</span><span lang="en">${e.fecha.en} · <span class="inlang">in Spanish</span></span></time>
    <h3>${e.titulo}</h3><p>${e.resumen}</p></a>`).join('');
};
