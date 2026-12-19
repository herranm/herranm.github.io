// Entradas del blog, de la más reciente a la más antigua.
// Para añadir una: crea su carpeta en blog/ y añade aquí un objeto al principio de la lista.
// Añádela también a blog/feed.xml (RSS) y a sitemap.xml, crea su imagen para compartir en img/og/
// y copia el bloque application/ld+json (BlogPosting) de otra entrada con sus datos.
window.ENTRADAS = [
  {
    url: "blog/cavia-museo-del-prado/",
    fecha: {es: "24 de abril de 2022", en: "April 24, 2022"},
    titulo: "El día que Cavia salvó el Museo del Prado",
    resumen: "En noviembre de 1891, mucho antes que Orson Welles, Mariano de Cavia incendió el Prado desde las páginas de <em>El Liberal</em>. Un fuego de mentira para evitar uno de verdad.",
    img: "img/blog/cavia-tarjeta.webp"
  },
  {
    url: "blog/larra-213-anos-despues/",
    fecha: {es: "13 de febrero de 2022", en: "February 13, 2022"},
    titulo: "Larra 213 años después",
    resumen: "Tras el disparo, el silencio. Tres cementerios, un arcón en el Prado y 65 años hasta que España reconoció a Fígaro como un verdadero hombre ilustre del XIX.",
    img: "img/blog/larra-tarjeta.webp"
  },
  {
    url: "blog/humanidades/",
    fecha: {es: "3 de noviembre de 2021", en: "November 3, 2021"},
    titulo: "Humanidades",
    resumen: "¿Las Humanidades se han ido muriendo solas o las hemos matado entre todos? Sobre enseñar una lengua sin su literatura ni su cultura.",
    img: "img/blog/goya-tarjeta.webp"
  },
  {
    url: "blog/cabrera-infante-censor-franquista/",
    fecha: {es: "31 de julio de 2018", en: "July 31, 2018"},
    titulo: "Cabrera Infante, el censor franquista y la casualidad",
    resumen: "Cómo la censura franquista acabó propiciando que <em>Tres tristes tigres</em> se publicara sin una sola alabanza al régimen que había condenado a su autor al exilio.",
    img: "img/blog/cafe-el-lucero-tarjeta.webp"
  }
];

// Pinta las tarjetas de las entradas. base: ruta hasta la raíz del sitio ("" o "../").
window.pintarEntradas = (el, base, n, h = 'h3') => {
  el.innerHTML = window.ENTRADAS.slice(0, n).map(e => `
    <a class="post" href="${base}${e.url}"><div class="art"><img src="${base}${e.img}" alt="" loading="lazy"></div>
    <time><span lang="es">${e.fecha.es}</span><span lang="en">${e.fecha.en} · <span class="inlang">in Spanish</span></span></time>
    <${h}>${e.titulo}</${h}><p>${e.resumen}</p></a>`).join('');
};
