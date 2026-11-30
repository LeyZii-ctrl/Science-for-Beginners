/* craft-corner.js – Fun Zone > Craft Corner ("Craft Lab")
   Shows every craft in ALL_CRAFTS (assets/data/crafts.js) as a colorful tile. A tile opens the Build Station
   (materials checklist + step tracker). Photos: assets/images/crafts/<craft id>.jpg (a "photo coming soon" slot is shown until a photo exists).
   Links like craft-corner.html#glass-bottles-1 open that craft straight away. */
(function () {
  const esc = SFB.esc;
  const $ = id => document.getElementById(id);
  const grid = $('craft-grid'), filters = $('craft-filters'), levelsEl = $('craft-levels'), count = $('craft-count'),
        search = $('craft-search'), empty = $('craft-empty'), modal = $('cl-modal');
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* small line icons (inline SVG, no emoji) */
  const SVG = (d, w = 22) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const CAMERA = SVG('<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.5"/>', 44);
  const TROPHY = SVG('<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 14v4M8 20h8"/>', 64);
  /* drawn illustrations (no photos) for the filter dials */
  const IMG = 'assets/images/';
  const ico = body => `<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true" focusable="false">${body}</svg>`;
  const DIAL_ICON = {
    All: ico('<circle cx="24" cy="24" r="24" fill="#dcfce7"/><path d="M25.7 11.6A12.5 12.5 0 0 1 36.5 24.4" fill="none" stroke="#16a34a" stroke-width="4.5" stroke-linecap="round"/><path d="M36.2 31.4L42.0 24.6L31.0 24.2Z" fill="#16a34a"/><path d="M33.9 31.7A12.5 12.5 0 0 1 17.4 34.6" fill="none" stroke="#16a34a" stroke-width="4.5" stroke-linecap="round"/><path d="M11.4 30.9L14.5 39.3L20.3 29.9Z" fill="#16a34a"/><path d="M12.4 28.7A12.5 12.5 0 0 1 18.1 13.0" fill="none" stroke="#16a34a" stroke-width="4.5" stroke-linecap="round"/><path d="M24.3 9.7L15.5 8.1L20.7 17.8Z" fill="#16a34a"/>'),
    Glass: ico('<circle cx="24" cy="24" r="24" fill="#dbeafe"/><rect x="15" y="9" width="18" height="6" rx="2" fill="#94a3b8"/><path d="M16 15h16v3c3 2 4 4 4 7v11a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V25c0-3 1-5 4-7z" fill="#bae6fd" stroke="#0284c7" stroke-width="2" stroke-linejoin="round"/><rect x="17" y="24" width="14" height="9" rx="2" fill="#fff" opacity=".85"/><path d="M17 22v14" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>'),
    Metal: ico('<circle cx="24" cy="24" r="24" fill="#ede9fe"/><path d="M13 14v20c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V14z" fill="#cbd5e1" stroke="#475569" stroke-width="2" stroke-linejoin="round"/><ellipse cx="24" cy="14" rx="11" ry="4.5" fill="#e2e8f0" stroke="#475569" stroke-width="2"/><path d="M13 22c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5M13 30c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5" fill="none" stroke="#64748b" stroke-width="1.8"/><path d="M17 17v18" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>'),
    Paper: ico('<circle cx="24" cy="24" r="24" fill="#ffedd5"/><path d="M8 17 24 10l16 7v18L24 42 8 35z" fill="#d6a15f" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/><path d="M8 17l16 7 16-7M24 24v18" fill="none" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/><path d="M16 13.5l16 7v5l-4-1.8v-4.3l-12-5.4z" fill="#fde68a" stroke="#92400e" stroke-width="1.5" stroke-linejoin="round"/>'),
    Plastic: ico('<circle cx="24" cy="24" r="24" fill="#ccfbf1"/><rect x="19.5" y="6" width="9" height="5" rx="1.5" fill="#0f766e"/><path d="M20 11h8v4c4 2.5 6 5 6 9v15a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V24c0-4 2-6.500 6-9z" fill="#7dd3fc" stroke="#0369a1" stroke-width="2" stroke-linejoin="round"/><rect x="14.8" y="25" width="18.4" height="8" fill="#fff" opacity=".85"/><path d="M19 17v20" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>')
  };
  const BELT_PICS = ['glass/glass-jars', 'metal/tin-cans', 'paper/newspaper-magazines', 'plastic/plastic-bottles', 'paper/cardboard-tubes', 'glass/glass-bottles',
    'metal/metal-bottle-caps', 'plastic/plastic-cups', 'paper/egg-cartons', 'metal/biscuit-tins', 'plastic/plastic-jugs', 'paper/juice-cartons'].map(n => IMG + 'recycling/' + n + '.jpg');
  const bolts = lvl => ({ Easy: 1, Medium: 2, Hard: 3 }[lvl] || 1);
  const pad = n => String(n).padStart(2, '0');

  /* ---- photo with graceful fallback to the "photo coming soon" slot ---- */
  window.CraftLab = { err(img) {
    const exts = ['jpg', 'jpeg', 'png', 'webp']; let t = +(img.dataset.t || 0);
    while (t < exts.length) { const next = `assets/images/crafts/${img.dataset.id}.${exts[t++]}`; img.dataset.t = t; if (!img.src.endsWith(next)) { img.src = next; return; } }
    img.onerror = null; img.remove();
  } };
  const slot = () => `<span class="cl-ph" aria-hidden="true">${CAMERA}<small>Photo coming soon</small></span>`;
  const photo = c => `<img src="assets/images/crafts/${esc(c.id)}.jpg" alt="${esc(c.title)} made from recycled ${esc(c.cat.toLowerCase())}" loading="lazy" decoding="async" data-id="${esc(c.id)}" onerror="CraftLab.err(this)">`;

  /* ---- hero extras: stats + conveyor belt ---- */
  const cats = ['Glass', 'Metal', 'Paper', 'Plastic'].filter(k => ALL_CRAFTS.some(c => c.cat === k));
  const solo = ALL_CRAFTS.filter(c => !c.adult).length;
  const stats = [[ALL_CRAFTS.length, 'Crafts to build'], [cats.length, 'Materials'], [solo, 'You can do alone']];
  $('cl-stats').innerHTML = stats.map(s => `<div class="cl-stat"><b data-n="${s[0]}">0</b><span>${s[1]}</span></div>`).join('');
  [].forEach.call($('cl-stats').querySelectorAll('b'), b => {
    const end = +b.dataset.n, t0 = performance.now();
    if (reduce) { b.textContent = end; return; }
    const tick = t => { const k = Math.min(1, (t - t0) / 1300); b.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  $('cl-belt').innerHTML = BELT_PICS.concat(BELT_PICS).map(src => `<span class="cl-belt-pic"><img src="${src}" alt="" loading="lazy" decoding="async" onerror="this.parentNode.remove()"></span>`).join('');

  /* ---- tiles ---- */
  grid.innerHTML = ALL_CRAFTS.map((c, i) => {
    const b = bolts(c.level);
    const power = [1, 2, 3].map(n => `<i class="${n <= b ? 'on' : ''}"></i>`).join('');
    const from = c.from ? `Made from: ${esc(c.from)}` : 'Starter project';
    return `<article class="cl-tile ${esc(c.cat.toLowerCase())}" id="${esc(c.id)}" style="--i:${Math.min(i, 14)}">
      <div class="cl-art"><span class="cl-num">#${pad(i + 1)}</span><span class="cl-help ${c.adult ? '' : 'solo'}">${c.adult ? 'Grown-up helper' : 'Do it alone'}</span>
        ${slot()}${photo(c)}</div>
      <div class="cl-body"><h3>${esc(c.title)}</h3><p class="cl-from">${from}</p>
        <div class="cl-meta"><span class="cl-time">${esc(c.time)}</span><span class="cl-power" role="img" aria-label="Level: ${esc(c.level)}">${power}</span></div>
        <button class="cl-go" type="button" data-id="${esc(c.id)}">Start build<span class="cl-ico play" aria-hidden="true"></span><span class="sr-only"> – ${esc(c.title)}</span></button></div></article>`;
  }).join('');
  const els = [].slice.call(grid.children);

  /* ---- filters ---- */
  let active = 'All', level = 'All', query = '';
  const catCount = k => ALL_CRAFTS.filter(c => k === 'All' || c.cat === k).length;
  filters.innerHTML = ['All'].concat(cats).map(k =>
    `<button class="cl-dial ${k === 'All' ? 'all' : k.toLowerCase()}" type="button" aria-pressed="${k === active}" data-cat="${k}">
      <span class="ic" aria-hidden="true">${DIAL_ICON[k]}</span>${k === 'All' ? 'All crafts' : k}<small>${catCount(k)} projects</small></button>`).join('');
  const levels = ['All'].concat(Array.from(new Set(ALL_CRAFTS.map(c => c.level))));
  levelsEl.innerHTML = levels.map(l => `<button class="cl-chip" type="button" aria-pressed="${l === level}" data-level="${l}">${l === 'All' ? 'Any level' : l}</button>`).join('');
  const hay = ALL_CRAFTS.map(c => (c.title + ' ' + c.cat + ' ' + (c.from || '') + ' ' + c.materials.join(' ')).toLowerCase());

  function apply() {
    let n = 0;
    ALL_CRAFTS.forEach((c, i) => {
      const ok = (active === 'All' || c.cat === active) && (level === 'All' || c.level === level) && (!query || hay[i].indexOf(query) > -1);
      els[i].hidden = !ok; if (ok) n++;
    });
    count.textContent = 'Showing ' + n + ' of ' + ALL_CRAFTS.length + ' crafts';
    empty.hidden = n !== 0;
  }
  filters.addEventListener('click', e => {
    const b = e.target.closest('.cl-dial'); if (!b) return;
    active = b.dataset.cat; [].forEach.call(filters.children, x => x.setAttribute('aria-pressed', x === b)); apply();
  });
  levelsEl.addEventListener('click', e => {
    const b = e.target.closest('.cl-chip'); if (!b) return;
    level = b.dataset.level; [].forEach.call(levelsEl.children, x => x.setAttribute('aria-pressed', x === b)); apply();
  });
  search.addEventListener('input', () => { query = search.value.trim().toLowerCase(); apply(); });
  grid.addEventListener('click', e => { const b = e.target.closest('.cl-go'); if (b) openCraft(b.dataset.id, b); });

  /* ---- Build Station ---- */
  let cur = null, step = 0, opener = null;
  const stepEl = $('cl-step'), nodes = $('cl-nodes'), prev = $('cl-prev'), next = $('cl-next');

  function updateParts() {
    const boxes = [].slice.call($('cl-parts').querySelectorAll('input')); const done = boxes.filter(b => b.checked).length;
    $('cl-parts-count').textContent = done + '/' + boxes.length + (done === boxes.length ? ' - ready' : '');
    $('cl-parts-bar').style.width = (boxes.length ? done / boxes.length * 100 : 0) + '%';
  }
  function confetti() {
    if (reduce) return; const box = $('cl-confetti'); box.innerHTML = '';
    const colors = ['#FFC933', '#FF5CA8', '#7CF3FF', '#5CFF8A', '#FF9A3C', '#B49CFF'];
    for (let i = 0; i < 40; i++) { const s = document.createElement('span'); const size = 8 + Math.random() * 10;
      s.style.left = Math.random() * 100 + '%'; s.style.animationDelay = Math.random() * .9 + 's'; s.style.width = size + 'px'; s.style.height = (i % 3 === 0 ? size * 2 : size) + 'px';
      s.style.background = colors[i % colors.length]; s.style.borderRadius = i % 2 ? '50%' : '3px'; box.appendChild(s); }
    setTimeout(() => { box.innerHTML = ''; }, 3600);
  }
  function go(n) {
    const total = cur.steps.length; step = Math.max(0, Math.min(total, n));
    nodes.innerHTML = cur.steps.map((s, i) => `<li class="${i < step ? 'done' : i === step ? 'now' : ''}"></li>`).join('');
    if (step < total) {
      $('cl-step-label').textContent = 'Step ' + (step + 1) + ' of ' + total;
      stepEl.innerHTML = `<div class="cl-bignum" aria-hidden="true">${step + 1}</div><p>${esc(cur.steps[step])}</p>`;
      next.textContent = step === total - 1 ? 'Finish!' : 'Next ›'; next.className = 'cl-btn go';
    } else {
      $('cl-step-label').textContent = 'Mission complete!';
      stepEl.innerHTML = `<div class="cl-win" aria-hidden="true">${TROPHY}</div><p>Amazing work! Your ${esc(cur.title.toLowerCase())} is ready.</p>
        <div class="cl-science"><b>Science power:</b> ${esc(cur.science)}</div>`;
      next.textContent = 'Next craft ›'; next.className = 'cl-btn more';
      confetti();
    }
    prev.disabled = step === 0;
    stepEl.classList.remove('swap'); void stepEl.offsetWidth; if (!reduce) stepEl.classList.add('swap');
  }
  function openCraft(id, from) {
    const c = ALL_CRAFTS.find(x => x.id === id); if (!c) return;
    cur = c; opener = from || null;
    const shell = modal.querySelector('.cl-m-shell'); shell.className = 'cl-m-shell ' + c.cat.toLowerCase();
    const src = (typeof CRAFT_CREDITS !== 'undefined' && CRAFT_CREDITS[c.id] && CRAFT_CREDITS[c.id].source) || '';
    $('cl-m-art').innerHTML = `${slot()}${photo(c)}` + (/^https?:\/\//.test(src) ? `<a class="cl-credit" href="${esc(src)}" target="_blank" rel="noopener">Photo source ↗</a>` : '');
    $('cl-m-title').textContent = c.title;
    $('cl-m-from').innerHTML = c.fromId ? `Made from: <a href="recycling-details.html?id=${esc(c.fromId)}">${esc(c.from)}</a>` : 'Starter project';
    $('cl-m-chips').innerHTML = `<span>${esc(c.time)}</span><span>Level: ${esc(c.level)}</span><span>${c.adult ? 'Grown-up helper needed' : 'Easy to do alone'}</span>`;
    $('cl-parts').innerHTML = c.materials.map((m, i) => `<li><label><input type="checkbox" id="part-${i}"><span>${esc(m)}</span></label></li>`).join('');
    updateParts(); go(0);
    if (!modal.open) { if (modal.showModal) modal.showModal(); else modal.setAttribute('open', ''); }
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    modal.querySelector('.cl-m-shell').scrollTop = 0;
  }
  function closeModal() { if (modal.open) modal.close(); }
  modal.addEventListener('close', () => {
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    els.forEach(x => x.classList.remove('is-target'));
    if (opener && document.body.contains(opener)) opener.focus();
  });
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });   /* click outside */
  $('cl-close').addEventListener('click', closeModal);
  $('cl-parts').addEventListener('change', updateParts);
  prev.addEventListener('click', () => go(step - 1));
  next.addEventListener('click', () => {
    if (step >= cur.steps.length) { const i = ALL_CRAFTS.findIndex(x => x.id === cur.id); openCraft(ALL_CRAFTS[(i + 1) % ALL_CRAFTS.length].id); return; }
    go(step + 1);
  });
  modal.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' && step < cur.steps.length) { go(step + 1); }
    else if (e.key === 'ArrowLeft' && step > 0) { go(step - 1); }
  });

  /* open the craft named in the address (#glass-bottles-1) */
  function goToHash() {
    const id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
    const i = ALL_CRAFTS.findIndex(c => c.id === id); if (i < 0) return;
    if (active !== 'All' || level !== 'All' || query) {
      active = 'All'; level = 'All'; query = ''; search.value = '';
      [].forEach.call(filters.children, x => x.setAttribute('aria-pressed', x.dataset.cat === 'All'));
      [].forEach.call(levelsEl.children, x => x.setAttribute('aria-pressed', x.dataset.level === 'All'));
      apply();
    }
    els.forEach(x => x.classList.remove('is-target')); els[i].classList.add('is-target');
    if (!cur || cur.id !== id || !modal.open) openCraft(id);
  }
  apply();
  goToHash();
  window.addEventListener('hashchange', goToHash);
})();
