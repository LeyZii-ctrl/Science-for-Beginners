/* =========================================================
   main.js – shared behaviour for every page
   Exposes window.SFB (icons + reusable helpers)
   ========================================================= */
(function () {
  document.documentElement.classList.add('js');

  const svg = (d, extra = '') =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;

  const ICONS = {
    paw: svg('<ellipse cx="7" cy="10" rx="1.8" ry="2.4"/><ellipse cx="17" cy="10" rx="1.8" ry="2.4"/><ellipse cx="10.5" cy="5.8" rx="1.7" ry="2.3"/><ellipse cx="13.5" cy="5.8" rx="1.7" ry="2.3"/><path d="M12 12c-3 0-5.5 3-5 5.5.4 2 2.600 2 5 1 2.400 1 4.600 1 5-1 .5-2.500-2-5.500-5-5.500Z"/>'),
    leaf: svg('<path d="M5 19C4 10 9 4 20 4c0 11-6 16-15 15Z"/><path d="M5 19 14 10"/>'),
    recycle: svg('<path d="M21 12a9 9 0 0 0-15-6.700L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 15 6.700l3-2.700"/><path d="M16 16h5v5"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.500-3.500"/>'),
    flask: svg('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.500 15h9"/>'),
    globe: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.500 3 14.500 0 18M12 3c-3 3.500-3 14.500 0 18"/>'),
    sprout: svg('<path d="M12 21v-9"/><path d="M12 12C12 8 9 6 4 6c0 4 2.500 6 8 6Z"/><path d="M12 14c0-3.500 2.500-6 8-6 0 4-3 6-8 6Z"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>'),
    drop: svg('<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11Z"/>'),
    wind: svg('<path d="M3 8h11a3 3 0 1 0-3-3M3 16h14a3 3 0 1 1-3 3M3 12h17a3 3 0 1 0-3-3"/>'),
    mountain: svg('<path d="m3 20 6-11 4 6 2-3 6 8Z"/>'),
    bin: svg('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/>'),
    book: svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z"/><path d="M4 21V5"/>'),
    heart: svg('<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.700A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11Z"/>'),
    target: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.200"/>'),
    users: svg('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.500 3-6 6.500-6s6.500 2.500 6.500 6"/><path d="M16 5a3.500 3.500 0 0 1 0 7M18 14c2 .8 3.500 2.700 3.500 6"/>'),
    bulb: svg('<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.200 1.500 3.500.7.7 1.300 1.500 1.500 2.500"/>'),
    shell: svg('<path d="M12 4c-5 0-8 4-8 8h16c0-4-3-8-8-8Z"/><path d="M4 12c0 5 3.500 8 8 8s8-3 8-8M12 4v16M8 6c-1.500 3-1.500 9 0 14M16 6c1.500 3 1.500 9 0 14"/>')
  };

  const NAV = [
    { t: 'Home', h: 'index.html', k: ['home'] },
    { t: 'Learning', id: 'learning', k: ['animals', 'plants', 'recycling'],
      items: [['Animals', 'animals.html', 'animals'], ['Plants', 'plants.html', 'plants'], ['Recycling', 'recycling.html', 'recycling']] },
    { t: 'Fun Zone', id: 'fun-zone', k: ['quiz', 'minigames', 'funfacts', 'crafts'],
      items: [['Short Quizzes', 'quizzes.html', 'quiz'], ['Mini Games', 'mini-games.html', 'minigames'], ['Fun Facts', 'fun-facts.html', 'funfacts'], ['Craft Corner', 'craft-corner.html', 'crafts']] },
    { t: 'About', h: 'about.html', k: ['about'] }
  ];
  const CHEVRON = '<svg class="chev" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  const LOGO = `<span class="logo" aria-hidden="true"><span class="lg-top">science</span><span class="lg-mid">quest</span><span class="lg-for">for<br>kids</span></span>`;

  /* ---------- Reusable helpers ---------- */
  const SFB = {
    ICONS,
    esc: s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),

    /* <img> with fallback chain: other extensions -> elegant placeholder */
    img(dir, file, alt) {
      const base = file.replace(/\.[^.]+$/, '');
      return `<img src="${dir}/${file}" alt="${SFB.esc(alt)}" loading="lazy" decoding="async" data-dir="${dir}" data-base="${base}" data-alt="${SFB.esc(alt)}" onerror="SFB.imgError(this)">`;
    },
    imgError(img) {
      const exts = ['jpg', 'jpeg', 'png', 'webp'];
      let tried = +(img.dataset.t || 0);
      while (tried < exts.length) {
        const next = `${img.dataset.dir}/${img.dataset.base}.${exts[tried++]}`;
        img.dataset.t = tried;
        if (!img.src.endsWith(next)) { img.src = next; return; }
      }
      img.onerror = null;
      img.replaceWith(SFB.placeholder(img.dataset.alt || 'Image'));
    },
    placeholder(label) {
      const d = document.createElement('div');
      d.className = 'img-placeholder';
      d.setAttribute('role', 'img');
      d.setAttribute('aria-label', label + ' – photo coming soon');
      d.innerHTML = ICONS.leaf + '<span>Photo coming soon</span>';
      return d;
    },

    /* Reusable card component (animals now, plants later) */
    cardHTML(i) {
      return `<article class="card item-card reveal">
        <a class="img-wrap" href="${i.href}" tabindex="-1" aria-hidden="true">${SFB.img(i.dir, i.file, i.alt)}</a>
        <div class="card-body">
          <span class="badge ${i.badgeClass || ''}">${SFB.esc(i.badge)}</span>
          <h3>${SFB.esc(i.title)}</h3>
          <p>${SFB.esc(i.text)}</p>
          <a class="btn btn-sm btn-primary" href="${i.href}">Learn More<span class="sr-only"> about ${SFB.esc(i.title)}</span></a>
        </div></article>`;
    },

    /* Fade-in on scroll */
    observe(root = document) {
      const els = root.querySelectorAll('.reveal:not(.in)');
      if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }), { threshold: .12 });
      els.forEach(e => io.observe(e));
    }
  };
  window.SFB = SFB;

  /* ---------- Header & footer (same on every page) ---------- */
  function buildChrome() {
    const page = document.body.dataset.page;
    const header = document.getElementById('site-header');
    if (header) {
      header.className = 'site-header';
      header.innerHTML = `<div class="container nav">
        <a class="brand" href="index.html" aria-label="Science Quest for Kids – home">${LOGO}<span class="sr-only">Science Quest for Kids</span></a>
        <button class="menu-btn" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu"><span></span></button>
        <ul class="nav-links" id="nav-links">${NAV.map(n => n.items
          ? `<li class="has-dd"><button type="button" class="dd-toggle${n.k.includes(page) ? ' active' : ''}" aria-expanded="false" aria-controls="dd-${n.id}" aria-haspopup="true">${n.t}${CHEVRON}</button>
              <ul class="dd-menu" id="dd-${n.id}" hidden>${n.items.map(([t, h, k]) => `<li><a href="${h}"${k === page ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul></li>`
          : `<li><a href="${n.h}"${n.k.includes(page) ? ' aria-current="page"' : ''}>${n.t}</a></li>`).join('')}</ul></div>`;
      const btn = header.querySelector('.menu-btn'), list = header.querySelector('.nav-links');
      const toggles = [...header.querySelectorAll('.dd-toggle')];
      /* Only one dropdown can be open at a time */
      const closeDD = except => toggles.forEach(t => {
        if (t === except) return;
        t.setAttribute('aria-expanded', 'false'); document.getElementById(t.getAttribute('aria-controls')).hidden = true;
      });
      toggles.forEach(t => t.addEventListener('click', e => {
        e.stopPropagation();
        const menu = document.getElementById(t.getAttribute('aria-controls'));
        const willOpen = t.getAttribute('aria-expanded') !== 'true';
        closeDD(willOpen ? t : null);
        t.setAttribute('aria-expanded', willOpen); menu.hidden = !willOpen;
      }));
      const close = () => { list.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Open menu'); };
      btn.addEventListener('click', () => {
        const open = list.classList.toggle('open');
        btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        if (!open) closeDD();
      });
      /* Clicking an option closes its dropdown (and the mobile menu) */
      list.addEventListener('click', e => { if (e.target.closest('a')) { closeDD(); close(); } });
      /* Clicking anywhere outside the menu closes any open dropdown */
      document.addEventListener('click', e => { if (!e.target.closest('.has-dd')) closeDD(); });
      document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        const openT = toggles.find(t => t.getAttribute('aria-expanded') === 'true');
        closeDD(); close(); if (openT) openT.focus();
      });
      window.addEventListener('resize', () => { if (innerWidth > 900) close(); closeDD(); });
      const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
      addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }
    const footer = document.getElementById('site-footer');
    if (footer) {
      footer.className = 'site-footer';
      footer.innerHTML = `<div class="container"><div class="foot-grid">
        <div><a class="brand" href="index.html">${LOGO}<span class="sr-only">Science Quest for Kids</span></a>
          <p>An educational website that helps beginners explore animals, plants and recycling.</p></div>
        <div><h3>Explore</h3><ul><li><a href="index.html">Home</a></li><li><a href="animals.html">Animals</a></li><li><a href="plants.html">Plants</a></li><li><a href="recycling.html">Recycling</a></li><li><a href="about.html">About us</a></li><li><a href="about.html#credits">Image credits</a></li><li><a href="about.html#why">Why learn science?</a></li></ul></div>
        <div><h3>Fun Zone</h3><ul><li><a href="quizzes.html">Short Quizzes</a></li><li><a href="mini-games.html">Mini Games</a></li><li><a href="fun-facts.html">Fun Facts</a></li><li><a href="craft-corner.html">Craft Corner</a></li></ul></div>
        </div><div class="foot-bottom">© <span id="yr"></span> Science Quest for Kids – an educational project.</div></div>`;
      footer.querySelector('#yr').textContent = new Date().getFullYear();
    }
  }

  /* ---------- Did You Know? rotator (home) ---------- */
  function initFacts() {
    const box = document.getElementById('fact-text');
    if (!box) return;
    const FACTS = [
      ['Animals', "A giraffe's tongue can be approximately 45–50 cm long."],
      ['Plants', 'Plants use sunlight to help produce their own food.'],
      ['Recycling', 'Recycling aluminum saves energy compared with producing new aluminum.'],
      ['Animals', 'A group of lions is called a pride.'],
      ['Plants', 'Trees release oxygen as part of photosynthesis.'],
      ['Animals', 'Butterflies taste with sensors on their feet.'],
      ['Recycling', 'Glass can be recycled many times without losing its quality.']
    ];
    const tag = document.getElementById('fact-tag'), dots = document.getElementById('fact-dots');
    dots.innerHTML = FACTS.map(() => '<i></i>').join('');
    let i = 0, timer;
    const show = n => {
      i = (n + FACTS.length) % FACTS.length;
      box.classList.add('fade');
      setTimeout(() => {
        box.textContent = FACTS[i][1]; tag.textContent = 'Science · ' + FACTS[i][0];
        [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
        box.classList.remove('fade');
      }, 180);
    };
    const auto = () => {
      clearInterval(timer);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show(i + 1), 8000);
    };
    document.getElementById('fact-prev').addEventListener('click', () => { show(i - 1); auto(); });
    document.getElementById('fact-next').addEventListener('click', () => { show(i + 1); auto(); });
    show(0); auto();
  }

  /* ---------- Plants page: render future plant cards ---------- */
  function initPlants() {
    const grid = document.getElementById('plant-grid');
    if (!grid || document.body.dataset.page === 'plants') return; /* plants.html is handled by plants.js */
    if (typeof PLANTS === 'undefined' || !PLANTS.length) return;
    document.getElementById('plants-soon')?.remove();
    grid.innerHTML = PLANTS.map(p => SFB.cardHTML({
      href: `plants.html#${p.id}`, dir: 'assets/images/plants', file: p.image, alt: 'Photo of ' + p.name,
      badge: p.cat, title: p.name, text: p.short })).join('');
    SFB.observe(grid);
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildChrome();
    document.querySelectorAll('[data-icon]').forEach(el => { el.insertAdjacentHTML('afterbegin', ICONS[el.dataset.icon] || ''); });
    initFacts(); initPlants(); SFB.observe();
  });
})();
