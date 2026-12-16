const ventures = [
  {
    id: 'arf', name: 'ARF', full: 'Autonomous Response Force', logo: 'assets/arf.jpg', fit: 'contain',
    short: 'AI-powered autonomous surveillance, target detection, recognition, tracking and intelligent threat response.',
    body: `<dl class="facts"><div><dt>Sector</dt><dd>Defense technology</dd></div><div><dt>Approach</dt><dd>AI-powered, autonomous</dd></div></dl><h4>Overview</h4><p>An advanced defense technology initiative focused on AI-powered autonomous surveillance, target detection, recognition, tracking, and intelligent threat response systems.</p><h4>Focus areas</h4><ul class="focus"><li>Autonomous surveillance</li><li>Target detection and recognition</li><li>Tracking</li><li>Intelligent threat response</li></ul>`
  },
  {
    id: 'shaf', name: 'SHAF', full: 'Shamshetovich Air Force', logo: 'assets/shaf.jpg', bg: 'black',
    short: 'Unmanned aerial vehicles and advanced military drone solutions. Made in Uzbekistan.',
    body: `<dl class="facts"><div><dt>Sector</dt><dd>Aerospace and technology</dd></div><div><dt>Origin</dt><dd>Made in Uzbekistan</dd></div></dl><h4>Overview</h4><p>An aerospace and technology initiative focused on unmanned aerial vehicles (UAVs) and advanced military drone solutions.</p><h4>Focus areas</h4><ul class="focus"><li>Unmanned aerial vehicles (UAVs)</li><li>Advanced military drone solutions</li></ul>`
  },
  {
    id: 'agb', name: 'AGB', full: 'Atabek Gold Brokerage', logo: 'assets/agb.jpg', bg: 'black',
    short: 'Gold sourcing and international trade, connecting global suppliers with emerging markets.',
    body: `<dl class="facts"><div><dt>Sector</dt><dd>Precious metals and commodities trading</dd></div><div><dt>Focus</dt><dd>Gold</dd></div></dl><h4>Overview</h4><p>A precious metals and commodities trading initiative focused on gold sourcing, international trade, strategic partnerships, and connecting global suppliers with emerging markets.</p><h4>Focus areas</h4><ul class="focus"><li>Gold sourcing</li><li>International trade</li><li>Strategic partnerships</li><li>Connecting global suppliers with emerging markets</li></ul>`
  },
  {
    id: 'tickbron', name: 'TICKBRON', full: 'International Travel Technology Platform', logo: 'assets/tickbron.jpg', bg: 'cream',
    short: 'A global hotel booking platform for travellers and hospitality partners.',
    body: `<dl class="facts"><div><dt>Sector</dt><dd>TravelTech</dd></div><div><dt>Markets</dt><dd>Uzbekistan, Dubai (UAE), Nigeria</dd></div><div><dt>Models</dt><dd>B2C and B2B</dd></div></dl>
      <p>TICKBRON is an international TravelTech initiative focused on developing a digital platform for global hotel reservations and hospitality services, with business development activities in Uzbekistan, Dubai (United Arab Emirates), and Nigeria.</p>
      <p style="margin-top:.8rem">The project aims to connect travellers, hotels, and international business partners through an accessible and technology-driven booking ecosystem.</p>
      <h4>Vision</h4>
      <p>To build a globally recognised TravelTech platform that simplifies accommodation booking and connects the international hospitality industry through digital innovation.</p>
      <h4>Mission</h4>
      <p>To make travel more accessible through convenient booking solutions, expanding international hotel partnerships, and creating new opportunities for cooperation across global markets.</p>
      <h4>Business development</h4>
      <p>TICKBRON is built around two strategic directions: B2C and B2B. The B2C model focuses on individual travellers and international hotel reservations. The B2B model focuses on hotel partnerships, corporate accommodation solutions, and hospitality distribution.</p>
      <h4>International presence and market development</h4>
      <p>TICKBRON is developing its business presence across Uzbekistan, Dubai (United Arab Emirates), and Nigeria, while exploring opportunities in other international markets, particularly across Europe, Asia, Africa, and the Middle East.</p>
      <h4>Technology and innovation</h4>
      <p>TICKBRON aims to integrate artificial intelligence, multilingual customer assistance, automated business processes, and CRM solutions to create an efficient and scalable operational ecosystem.</p>
      <h4>Long-term ambition</h4>
      <p>To establish TICKBRON as an internationally competitive TravelTech brand, connecting people, accommodation providers, and business opportunities across borders.</p>
      <p class="tagline">Think Globally. Connect Internationally. Travel Without Boundaries.</p>`
  },
  {
    id: 'lepos', name: 'FC LEPOS', full: 'Football Club', logo: 'assets/lepos.jpg', fit: 'contain',
    short: 'Developing young talent and building competitive football teams.',
    body: `<dl class="facts"><div><dt>Sector</dt><dd>Sports</dd></div><div><dt>Focus</dt><dd>Football development</dd></div></dl><h4>Overview</h4><p>A football development initiative focused on nurturing young talent, building competitive football teams, fostering international partnerships, and creating opportunities for aspiring players through professional football development.</p><h4>Focus areas</h4><ul class="focus"><li>Nurturing young talent</li><li>Building competitive football teams</li><li>Fostering international partnerships</li><li>Creating opportunities for aspiring players</li></ul>`
  }
];

// Order from the client's hand sketch: Tickbron, FC Lepos, ARF, AGB, SHAF
const order = ['tickbron', 'lepos', 'arf', 'agb', 'shaf'];
ventures.sort((x, y) => order.indexOf(x.id) - order.indexOf(y.id));

const tileHTML = v => `<div class="tile" ${v.bg ? `data-bg="${v.bg}"` : ''} ${v.fit ? `data-fit="${v.fit}"` : ''}><img src="${v.logo}" alt="${v.name} logo" loading="lazy"></div>`;

const list = document.getElementById('projectGrid');
ventures.forEach((v, i) => {
  const li = document.createElement('li');
  li.innerHTML = `<button class="card" data-i="${i}" aria-haspopup="dialog">
    ${tileHTML(v)}
    <h3>${v.name}</h3><p class="card__full">${v.full}</p><p class="card__desc">${v.short}</p>
    <span class="card__more">Read more</span></button>`;
  list.appendChild(li);
});

// Modal
const modal = document.getElementById('modal');
list.addEventListener('click', e => {
  const b = e.target.closest('.card'); if (!b) return;
  const v = ventures[b.dataset.i];
  document.getElementById('mLogo').outerHTML = tileHTML(v).replace('class="tile"', 'class="tile" id="mLogo"');
  document.getElementById('mTitle').textContent = v.name;
  document.getElementById('mSub').textContent = v.full;
  document.getElementById('mBody').innerHTML = v.body;
  modal.scrollTop = 0;
  modal.showModal();
});
document.getElementById('mClose').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

// Photo carousel
(function () {
  const root = document.getElementById('carousel');
  const slides = [...root.querySelectorAll('.slide')];
  const dots = root.querySelector('.carousel__dots');
  let cur = 0, timer;
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.setAttribute('role', 'tab'); d.setAttribute('aria-label', 'Photo ' + (i + 1));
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
    timer = setInterval(() => go(cur + 1), 5000);
  }
  root.addEventListener('mouseenter', () => clearInterval(timer));
  root.addEventListener('mouseleave', restart);
  go(0); restart();
})();
