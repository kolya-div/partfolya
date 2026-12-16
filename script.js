// Texts live in i18n.js (UI, PROJECTS). Every visit starts in English.
let lang = 'en';
const LANGS = ['en', 'ru', 'uz'];

const el = (tag, props = {}, children = []) => {
  const n = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => (k === 'text' ? (n.textContent = v) : n.setAttribute(k, v)));
  children.forEach(c => n.appendChild(c));
  return n;
};

function tile(p, cls = 'tile') {
  const attrs = { class: cls };
  if (p.bg) attrs['data-bg'] = p.bg;
  if (p.fit) attrs['data-fit'] = p.fit;
  return el('div', attrs, [el('img', { src: p.logo, alt: `${p.name} ${UI[lang].logoOf}`, loading: 'lazy' })]);
}

// ---- project cards
const grid = document.getElementById('projectGrid');
function renderGrid() {
  grid.replaceChildren();
  PROJECTS.forEach((p, i) => {
    const t = p[lang];
    const card = el('button', { class: 'card', 'data-i': i, 'aria-haspopup': 'dialog' }, [
      tile(p),
      el('h3', { text: p.name }),
      el('p', { class: 'card__full', text: t.full }),
      el('p', { class: 'card__desc', text: t.short }),
      el('span', { class: 'card__more', text: UI[lang].readMore })
    ]);
    grid.appendChild(el('li', {}, [card]));
  });
}

// ---- videos: poster cards in the project window, click opens a large player
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const vbox = document.getElementById('vbox'), vPlayer = document.getElementById('vPlayer');
let vList = [], vIdx = 0;
function playVideo(i) {
  vIdx = (i + vList.length) % vList.length;
  const v = vList[vIdx];
  vPlayer.pause();
  vPlayer.setAttribute('poster', `${v.src}.jpg`);
  vPlayer.src = `${v.src}.mp4`;
  vPlayer.play().catch(() => {});
  const multi = vList.length > 1;
  document.getElementById('vPrev').hidden = !multi;
  document.getElementById('vNext').hidden = !multi;
}
function openVideo(list, i) {
  vList = list;
  playVideo(i);
  if (!vbox.open) vbox.showModal();
}
vbox.addEventListener('close', () => { vPlayer.pause(); vPlayer.removeAttribute('src'); vPlayer.load(); });
document.getElementById('vClose').addEventListener('click', () => vbox.close());
document.getElementById('vPrev').addEventListener('click', () => playVideo(vIdx - 1));
document.getElementById('vNext').addEventListener('click', () => playVideo(vIdx + 1));
vbox.addEventListener('click', e => { if (e.target === vbox) vbox.close(); });
document.addEventListener('keydown', e => {
  if (!vbox.open) return;
  if (e.key === 'ArrowLeft') playVideo(vIdx - 1);
  if (e.key === 'ArrowRight') playVideo(vIdx + 1);
});
function videoGrid(p, videos) {
  return el('div', { class: 'vgrid' }, videos.map((v, i) => {
    const b = el('button', { class: v.ratio === '16/9' ? 'vcard vcard--wide' : 'vcard', type: 'button',
      'aria-label': `${p.name}, ${UI[lang].videoN} ${i + 1}`, 'aria-haspopup': 'dialog' }, [
      el('img', { src: `${v.src}.jpg`, alt: '', loading: 'lazy' }),
      el('span', { class: 'vcard__play', 'aria-hidden': 'true' }),
      el('span', { class: 'vcard__time', text: fmt(v.d) })
    ]);
    b.addEventListener('click', () => openVideo(videos, i));
    return b;
  }));
}

// ---- modal
const modal = document.getElementById('modal');
let openIndex = null;
function renderModal() {
  if (openIndex === null) return;
  const p = PROJECTS[openIndex], t = p[lang];
  const logo = tile(p); logo.id = 'mLogo';
  document.getElementById('mLogo').replaceWith(logo);
  document.getElementById('mTitle').textContent = p.name;
  document.getElementById('mSub').textContent = t.full;
  const body = document.getElementById('mBody');
  body.replaceChildren();
  const dl = el('dl', { class: 'facts' });
  t.facts.forEach(([k, v]) => dl.appendChild(el('div', {}, [el('dt', { text: k }), el('dd', { text: v })])));
  body.appendChild(dl);
  t.blocks.forEach(b => {
    if (b.h) body.appendChild(el('h4', { text: b.h }));
    if (b.p) body.appendChild(el('p', { text: b.p }));
    if (b.ul) body.appendChild(el('ul', { class: 'focus' }, b.ul.map(x => el('li', { text: x }))));
  });
  if (p.pdf) {
    body.appendChild(el('h4', { text: UI[lang].docsTitle }));
    body.appendChild(el('a', { class: 'pdf', href: p.pdf.src, target: '_blank', rel: 'noopener' }, [
      el('span', { class: 'pdf__icon', text: 'PDF', 'aria-hidden': 'true' }),
      el('span', { class: 'pdf__name', text: UI[lang].pdfOpen }),
      el('span', { class: 'pdf__size', text: p.pdf.size })
    ]));
  }
  const m = p.media;
  if (m && m.photos) {
    body.appendChild(el('h4', { text: t.photosTitle || UI[lang].photosTitle }));
    body.appendChild(el('div', { class: 'gallery' }, m.photos.map((src, i) =>
      el('a', { href: `${src}.jpg`, target: '_blank', rel: 'noopener' }, [
        el('img', { src: `${src}.jpg`, alt: `${p.name}, ${UI[lang].photoN} ${i + 1}`, loading: 'lazy' })
      ])
    )));
  }
  if (m && m.videos) {
    body.appendChild(el('h4', { text: UI[lang].videosTitle }));
    body.appendChild(videoGrid(p, m.videos));
  }
  if (t.tagline) body.appendChild(el('p', { class: 'tagline', text: t.tagline }));
}
grid.addEventListener('click', e => {
  const b = e.target.closest('.card'); if (!b) return;
  openIndex = +b.dataset.i;
  renderModal();
  modal.scrollTop = 0;
  modal.showModal();
});
modal.addEventListener('close', () => { openIndex = null; });
document.getElementById('mClose').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

// ---- language
function setLang(l) {
  lang = l;
  const u = UI[l];
  document.documentElement.lang = l;
  document.title = u.pageTitle;
  document.querySelector('meta[name="description"]').setAttribute('content', u.pageDesc);
  document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = u[n.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-alt]').forEach(n => n.setAttribute('alt', u[n.dataset.i18nAlt]));
  document.querySelectorAll('[data-i18n-aria]').forEach(n => n.setAttribute('aria-label', u[n.dataset.i18nAria]));
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  document.querySelectorAll('.carousel__dots button').forEach((d, i) => d.setAttribute('aria-label', `${u.photoN} ${i + 1}`));
  renderGrid();
  renderModal();
}
document.querySelectorAll('.lang').forEach(box => box.addEventListener('click', e => {
  const b = e.target.closest('button[data-lang]');
  if (b && LANGS.includes(b.dataset.lang)) setLang(b.dataset.lang);
}));

// ---- photo carousel
(function () {
  const root = document.getElementById('carousel');
  const slides = [...root.querySelectorAll('.slide')];
  const dots = root.querySelector('.carousel__dots');
  let cur = 0, timer;
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.setAttribute('role', 'tab');
    d.addEventListener('click', () => { go(i); restart(); });
    dots.appendChild(d);
  });
  function go(n) {
    cur = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === cur));
    [...dots.children].forEach((d, i) => d.setAttribute('aria-selected', i === cur));
  }
  function restart() {
    clearInterval(timer);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(() => go(cur + 1), 3000);
  }
  root.addEventListener('mouseenter', () => clearInterval(timer));
  root.addEventListener('mouseleave', restart);
  go(0); restart();
})();

setLang('en');

// ---- anonymous visit counter (random id in this browser, no cookies, no IP stored)
(function () {
  if (/^(localhost|127\.|\[::1\])/.test(location.hostname)) return;
  try {
    let id = localStorage.getItem('vid');
    if (!id) { id = crypto.randomUUID(); localStorage.setItem('vid', id); }
    fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }), keepalive: true }).catch(() => {});
  } catch (e) { /* counter is optional */ }
})();
