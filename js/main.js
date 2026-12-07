// ===== CONFIGURACIÓN =====
const WHATSAPP = '5219841274323';            // WhatsApp de Ruben Barrera (con código de país, sin + ni espacios)
const FB = 'https://www.facebook.com/profile.php?id=61552108895730';
const IG = 'https://www.instagram.com/popolvuh.adventure/';

const root = document.documentElement.dataset.root || '';
const store = { set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const t = (es, en) => `<span data-l="es">${es}</span><span data-l="en">${en}</span>`;
let lang = document.documentElement.lang;
const wa = x => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(x)}`;
const path = location.pathname.replace(/\/$/, '/index.html');
const activo = h => h === 'index.html' ? (/(^|\/)index\.html$/.test(path) && !path.includes('/tours/'))
  : h === 'tours/index.html' ? path.includes('/tours/') : path.endsWith('/' + h);
const a = (h, l, x = '') => `<a href="${root}${h}"${x}>${l}</a>`;

// ===== ENCABEZADO Y PIE (se editan una sola vez, aquí) =====
const NAV = [['index.html', t('Inicio', 'Home')], ['tours/index.html', t('Tours', 'Tours')], ['tour-privado.html', t('Tours privados', 'Private tours')],
  ['nosotros.html', t('Nosotros', 'About us')], ['contacto.html', t('Contacto', 'Contact')]];
$('#site-header').outerHTML = `<a class="skip" href="#contenido">${t('Saltar al contenido', 'Skip to content')}</a><div class="banner"><a data-wa href="#">${t('¿Dudas? Escríbenos por WhatsApp', 'Questions? Message us on WhatsApp')}</a></div>
<header class="header">
  <a class="logo" href="${root}index.html"><span class="logo-name">Popol Vuh</span><span class="logo-sub">Adventure</span></a>
  <nav id="menu" class="nav" aria-label="Menu">${NAV.map(([h, l]) => a(h, l, activo(h) ? ' aria-current="page"' : '')).join('')}</nav>
  <div class="controls">
    <div class="lang" role="group" aria-label="Idioma / Language"><button type="button" data-lang="es">ES</button><button type="button" data-lang="en">EN</button></div>
    <button id="btn-tema" class="chip" aria-label="Claro / Oscuro"></button>
    <a class="btn btn-small" data-wa href="#">${t('Reservar', 'Book now')}</a>
    <button id="btn-menu" class="chip menu-toggle" aria-label="Menu" aria-expanded="false">☰</button>
  </div>
</header>`;
$('#site-footer').outerHTML = `<footer class="foot"><div class="foot-in">
  <div><h4>Popol Vuh Adventure</h4><p>Playa del Carmen, Q.R.</p><p><a href="mailto:contacto@popolvuhadventure.com">contacto@popolvuhadventure.com</a></p><p>+52 984 127 4323</p></div>
  <div><h4>Tours</h4><ul><li>${a('tours/tulum.html', 'Tulum')}</li><li>${a('tours/chichen-itza.html', 'Chichén Itzá')}</li><li>${a('tours/coba.html', 'Cobá')}</li><li>${a('tour-privado.html', t('Tours privados', 'Private tours'))}</li><li>${a('nacionales.html', t('Tarifa nacional', 'National rate'))}</li></ul></div>
  <div><h4>${t('Información', 'Information')}</h4><ul><li>${a('nosotros.html', t('Nosotros', 'About us'))}</li><li>${a('contacto.html', t('Contacto', 'Contact'))}</li><li>${a('terminos.html', t('Términos y condiciones', 'Terms and conditions'))}</li><li>${a('privacidad.html', t('Política de privacidad', 'Privacy policy'))}</li><li>${a('reembolso.html', t('Política de reembolso', 'Refund policy'))}</li></ul></div>
  <div><h4>${t('Síguenos', 'Follow us')}</h4><ul><li><a href="${FB}" target="_blank" rel="noopener">Facebook</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a data-wa href="#">WhatsApp</a></li></ul></div>
</div><p class="copy">© ${new Date().getFullYear()} Popol Vuh Adventure</p></footer>
<a class="wa-float" data-wa href="#" aria-label="WhatsApp"><svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.3 0 .5l-.3.4-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4Z"/></svg></a>`;

// ===== MENSAJES DE WHATSAPP =====
const HI = { reserva: ['¡Hola! Quiero reservar', 'Hello! I would like to book'], privado: ['¡Hola! Quiero cotizar un tour privado', 'Hello! I would like a quote for a private tour'],
  contacto: ['¡Hola! Tengo una consulta', 'Hello! I have a question'], info: ['¡Hola! Quisiera información sobre sus tours.', 'Hello! I would like information about your tours.'] };
const LB = { nombre: ['Nombre', 'Name'], fecha: ['Fecha', 'Date'], adultos: ['Adultos', 'Adults'], ninos: ['Niños', 'Children'], hotel: ['Hotel o punto de recogida', 'Hotel or pickup point'],
  tarifa: ['Tarifa', 'Rate'], destino: ['Destino', 'Destination'], notas: ['Comentarios', 'Comments'], mensaje: ['Mensaje', 'Message'] };
const TAR = { nacional: ['Nacional', 'Mexican national'], extranjero: ['Extranjero', 'Visitor'] };
const i = () => lang === 'en' ? 1 : 0;


// ===== PRECIOS (se editan en data/precios.js) =====
const TARIFAS = ['nacional', 'extranjero'];
const guardada = () => { try { const v = localStorage.getItem('tarifa'); return TARIFAS.includes(v) ? v : null; } catch (e) { return null; } };
const tipo = () => ($('input[name=tarifa]:checked') || {}).value || guardada();
function precios() {
  const P = window.PRECIOS || {}, tp = tipo();
  $$('[data-precio]').forEach(el => {
    const d = P[el.dataset.precio] || {}, vals = ['nacional', 'extranjero'].map(k => d[k]).filter(Boolean);
    const v = tp ? d[tp] : (vals.length ? Math.min(...vals) : null);
    el.innerHTML = v ? `${tp ? '' : t('Desde ', 'From ')}$${v.toLocaleString('es-MX')} ${P.moneda || 'MXN'} ${t('por persona', 'per person')}` : t('Consultar precio', 'Ask for price');
  });
  $$('[data-nota-ine]').forEach(el => el.hidden = tp !== 'nacional');
  syncBarra();
}
const pedida = new URLSearchParams(location.search).get('tarifa') || document.documentElement.dataset.tarifa;
const inicial = TARIFAS.includes(pedida) ? pedida : guardada();
if (pedida && inicial) store.set('tarifa', inicial);
if (inicial) { const r = $(`input[name=tarifa][value=${inicial}]`); if (r) r.checked = true; }
$$('input[name=tarifa]').forEach(r => r.addEventListener('change', () => { store.set('tarifa', r.value); precios(); }));

// ===== IDIOMA, TEMA, MENÚ =====
const titulo = $('title'), tituloES = titulo.textContent;
function aplicarIdioma() {
  document.documentElement.lang = lang;
  titulo.textContent = lang === 'en' ? titulo.dataset.en : tituloES;
  $$('[data-es]').forEach(o => o.textContent = o.dataset[lang]);
  $$('[data-aes]').forEach(b => b.setAttribute('aria-label', b.dataset['a' + lang]));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $$('[data-wa]').forEach(l => {
    const tour = l.dataset.tour;
    l.href = wa(tour ? `${HI.reserva[i()]}: ${tour}` : HI.info[i()]);
    l.target = '_blank'; l.rel = 'noopener';
  });
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; store.set('idioma', lang); aplicarIdioma(); }));
const iconoTema = () => $('#btn-tema').textContent = document.documentElement.dataset.theme === 'dark' ? '☀' : '☾';
$('#btn-tema').addEventListener('click', () => {
  const x = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = x; store.set('tema', x); iconoTema();
});
$('#btn-menu').addEventListener('click', e => e.currentTarget.setAttribute('aria-expanded', $('#menu').classList.toggle('open')));
$$('#menu a').forEach(l => l.addEventListener('click', () => $('#menu').classList.remove('open')));
const hoy = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
$$('input[type=date]').forEach(x => x.min = hoy);


// ===== ETAPA 2: comportamiento =====
function syncBarra() { const p = $('.price-big'), b = $('.barra-precio'); if (p && b) b.innerHTML = p.innerHTML; }

// Estelas de la portada: abren al pasar el cursor, al tocar o con teclado; un clic las fija; Esc o clic fuera las cierra
(function () {
  const box = $('.estelas'); if (!box) return;
  box.classList.add('js');
  const items = $$('.estela', box), hover = matchMedia('(hover:hover)');
  let fijada = null;
  const abrir = el => items.forEach(x => x.classList.toggle('is-open', x === el));
  const cerrar = () => { fijada = null; abrir(null); };
  items.forEach(el => {
    el.addEventListener('mouseenter', () => { if (hover.matches && !fijada) abrir(el); });
    el.addEventListener('focusin', () => { if (!fijada) abrir(el); });
    el.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      if (fijada === el) cerrar(); else { fijada = el; abrir(el); }
    });
    el.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === el) { e.preventDefault(); el.click(); } });
  });
  box.addEventListener('mouseleave', () => { if (!fijada) abrir(null); });
  box.addEventListener('focusout', e => { if (!box.contains(e.relatedTarget) && !fijada) abrir(null); });
  document.addEventListener('click', e => { if (!box.contains(e.target)) cerrar(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
})();

// Encabezado compacto al bajar; menú móvil se cierra con Esc o al tocar fuera
(function () {
  const h = $('.header'); let espera = false;
  const f = () => { h.classList.toggle('compacto', scrollY > 40); espera = false; };
  addEventListener('scroll', () => { if (!espera) { espera = true; requestAnimationFrame(f); } }, { passive: true }); f();
  const cerrar = () => { $('#menu').classList.remove('open'); $('#btn-menu').setAttribute('aria-expanded', 'false'); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
  document.addEventListener('click', e => { if (!e.target.closest('.header')) cerrar(); });
})();

// Preguntas frecuentes: una abierta a la vez
$$('.faq details').forEach(d => d.name = 'faq');

// Botones − / + para personas (el campo queda primero en el DOM para que la etiqueta lo enfoque)
$$('.form input[type=number]').forEach(inp => {
  const w = document.createElement('div'); w.className = 'stepper'; inp.before(w);
  const mk = (txt, d, cls, es, en) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.className = cls; b.dataset.aes = es; b.dataset.aen = en;
    b.addEventListener('click', () => { inp.value = Math.min(+inp.max || 99, Math.max(+inp.min || 0, (parseInt(inp.value, 10) || 0) + d)); inp.dispatchEvent(new Event('input', { bubbles: true })); });
    return b;
  };
  w.append(inp, mk('−', -1, 'menos', 'Menos', 'Fewer'), mk('+', 1, 'mas', 'Más', 'More'));
});

// Formularios: errores claros en el idioma activo y envío a WhatsApp
const MSG = { nombre: ['Escribe tu nombre', 'Please enter your name'], fecha: ['Elige una fecha desde hoy', 'Choose a date from today'], adultos: ['Indica al menos 1 persona', 'Enter at least 1 person'],
  hotel: ['Indica tu hotel o punto de recogida', 'Enter your hotel or pickup point'], mensaje: ['Escribe tu mensaje', 'Please write your message'] };
$$('form[data-form]').forEach(f => {
  f.noValidate = true;
  f.addEventListener('input', e => {
    e.target.removeAttribute('aria-invalid');
    const x = (e.target.closest('.stepper') || e.target).nextElementSibling; if (x && x.classList.contains('err')) x.remove();
  });
  f.addEventListener('submit', e => {
    e.preventDefault();
    $$('.err', f).forEach(x => x.remove());
    const malos = [...f.elements].filter(c => c.name && c.willValidate && !c.checkValidity());
    malos.forEach(c => {
      c.setAttribute('aria-invalid', 'true');
      const m = MSG[c.name] || ['Revisa este dato', 'Check this field'];
      (c.closest('.stepper') || c).insertAdjacentHTML('afterend', `<span class="err" role="alert">${t(m[0], m[1])}</span>`);
    });
    if (malos.length) { malos[0].focus(); return; }
    const d = Object.fromEntries(new FormData(f)), tour = f.dataset.tour || '';
    const lines = Object.keys(LB).filter(k => d[k]).map(k => `${LB[k][i()]}: ${k === 'tarifa' ? TAR[d[k]][i()] : d[k]}`);
    const url = wa(`${HI[f.dataset.form][i()]}${tour ? ': ' + tour : ''}\n` + lines.join('\n'));
    const v = window.open(url, '_blank'); if (v) v.opener = null; else location.href = url;
  });
});

// Barra fija "Reservar" en celular (páginas de tour): se oculta cuando el formulario está a la vista
(function () {
  const form = $('.book form[data-form=reserva]'); if (!form) return;
  const book = form.closest('.book'); book.id = 'reserva';
  const bar = document.createElement('div'); bar.className = 'barra-reserva';
  bar.innerHTML = `<div class="barra-info"><strong>${$('h1').textContent}</strong><span class="barra-precio"></span></div><a class="btn" href="#reserva">${t('Reservar', 'Book now')}</a>`;
  document.body.append(bar); syncBarra();
  new IntersectionObserver(([en]) => { bar.classList.toggle('oculta', en.isIntersecting); document.body.classList.toggle('con-barra', !en.isIntersecting); }).observe(book);
})();

// Copiar teléfono o correo: <button data-copy="texto">
$$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const v = b.dataset.copy, o = b.innerHTML;
  try { await navigator.clipboard.writeText(v); } catch (e) { const a = document.createElement('textarea'); a.value = v; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
  b.innerHTML = t('Copiado ✓', 'Copied ✓'); setTimeout(() => { b.innerHTML = o; }, 1500);
}));

document.head.insertAdjacentHTML('beforeend', `<link rel="icon" href="${root}img/favicon.svg" type="image/svg+xml">`);
if ($('main')) $('main').id = 'contenido';
aplicarIdioma(); iconoTema(); precios();