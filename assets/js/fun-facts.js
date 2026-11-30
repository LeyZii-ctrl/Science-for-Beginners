/* =========================================================
   fun-facts.js – Fun Zone > Fun Facts
   Amazing numbers, spinner, fact of the day, record breakers
   and a filterable fact explorer. (True or False lives in Mini Games.)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('fact-grid');
  if (!grid || typeof ANIMALS === 'undefined' || typeof PLANTS === 'undefined') return;
  const esc = SFB.esc;
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const aImg = id => { const a = ANIMALS.find(x => x.id === id); return SFB.img('assets/images/animals', a.image, a.name); };
  const pImg = id => { const p = PLANTS.find(x => x.id === id); return SFB.img('assets/images/plants/' + PLANT_FOLDERS[p.cat], p.image, p.name); };
  const circ = (html, s) => `<span class="circ" style="--s:${s}px">${html}</span>`;
  const TCLASS = { Animals: 't-animals', Plants: 't-plants', Recycling: 't-recycling' };

  /* ---- fact pool built from the data already on the site ---- */
  const pool = [];
  ANIMALS.forEach(a => (a.facts || []).forEach(t => pool.push({ topic: 'Animals', name: a.name, text: t,
    href: `animal-details.html?id=${a.id}`, dir: 'assets/images/animals', file: a.image })));
  PLANTS.forEach(p => (p.facts || []).forEach(t => pool.push({ topic: 'Plants', name: p.name, text: t,
    href: `plant-details.html?id=${p.id}`, dir: 'assets/images/plants/' + PLANT_FOLDERS[p.cat], file: p.image })));
  [['Recycling aluminum saves energy compared with making new aluminum.', 'Aluminum cans'],
   ['Glass can be recycled many times without losing its quality.', 'Glass bottles'],
   ['Paper can be recycled several times before its fibers get too short to use again.', 'Paper'],
   ['Some plastic bottles are recycled into new bottles and even into fibers for clothes.', 'Plastic bottles']]
    .forEach(([text, name]) => pool.push({ topic: 'Recycling', name, text, href: 'recycling.html', dir: 'assets/images/home', file: 'topic-recycling.jpg' }));

  /* ---- 1. Amazing numbers (count-up) ---- */
  const stats = [
    { n: ANIMALS.length, label: 'Animals to meet', icon: SFB.ICONS.paw, c: 'blue' },
    { n: PLANTS.length, label: 'Plants to discover', icon: SFB.ICONS.sprout, c: 'green' },
    { n: pool.length, label: 'Fun facts to learn', icon: SFB.ICONS.bulb, c: 'orange' },
    { n: 4, label: 'Materials to recycle', icon: SFB.ICONS.recycle, c: 'navy' }];
  const sEl = document.getElementById('fx-stats');
  sEl.innerHTML = stats.map(s => `<div class="fx-stat ${s.c} reveal"><span class="ic" aria-hidden="true">${s.icon}</span><b data-n="${s.n}">0</b><span>${s.label}</span></div>`).join('');
  sEl.querySelectorAll('b').forEach(b => {
    const end = +b.dataset.n, t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 1200); b.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });

  /* ---- 2. Spinner ---- */
  const spotText = document.getElementById('spot-text'), spotTag = document.getElementById('spot-tag'), spotLink = document.getElementById('spot-link');
  const wheel = document.getElementById('wheel'), icon = document.getElementById('wheel-icon');
  let spinning = false, turns = 0;
  icon.innerHTML = aImg('giraffe');
  wheel.addEventListener('click', () => {
    if (spinning) return; spinning = true; turns += 2;
    icon.style.transform = `rotate(${turns * 360}deg)`; spotText.classList.add('fade');
    setTimeout(() => {
      const f = pool[Math.floor(Math.random() * pool.length)];
      spotText.textContent = f.text; spotTag.textContent = `${f.topic} · ${f.name}`; spotTag.className = 'tag ' + TCLASS[f.topic];
      icon.innerHTML = SFB.img(f.dir, f.file, ''); spotLink.href = f.href; spotLink.hidden = false; spotText.classList.remove('fade'); spinning = false;
    }, 900);
  });

  /* ---- 3. Fact of the day (same fact all day) ---- */
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
  const fd = pool[(day * 7) % pool.length];
  document.getElementById('fx-day').innerHTML = `<div class="fd-img">${SFB.img(fd.dir, fd.file, fd.name)}</div>
    <div class="fd-body"><span class="tag ${TCLASS[fd.topic]}">Fact of the Day · ${esc(fd.topic)}</span><h3>${esc(fd.name)}</h3><p>${esc(fd.text)}</p>
    <a class="fx-more" href="${fd.href}">Learn more ›</a></div>`;

  /* ---- 4. Record breakers ---- */
  const RB = [
    [aImg('giraffe'), 'Tallest land animal', 'Giraffe', 'Giraffes can grow up to about 5 meters tall.', 'animal-details.html?id=giraffe', 'blue'],
    [aImg('elephant'), 'Biggest land animal', 'Elephant', 'African elephants are the largest animals living on land.', 'animal-details.html?id=elephant', 'green'],
    [aImg('owl'), 'Head-turning champ', 'Owl', 'An owl can turn its head about 270 degrees.', 'animal-details.html?id=owl', 'orange'],
    [aImg('octopus'), 'Most hearts', 'Octopus', 'An octopus has three hearts and eight arms.', 'animal-details.html?id=octopus', 'navy'],
    [pImg('sunflower'), 'Sun follower', 'Sunflower', 'Young sunflowers turn their heads to follow the sun.', 'plant-details.html?id=sunflower', 'orange'],
    [pImg('coconut'), 'Ocean traveler', 'Coconut', 'Coconuts can float across the sea and sprout on faraway beaches.', 'plant-details.html?id=coconut', 'blue'],
    [pImg('old-man-cactus'), 'Hairiest cactus', 'Old Man Cactus', 'Long white hairs cover this cactus like an old man\'s beard.', 'plant-details.html?id=old-man-cactus', 'green'],
    [aImg('honeybee'), 'Best dancer', 'Honeybee', 'Honeybees do a waggle dance to show where flowers are.', 'animal-details.html?id=honeybee', 'navy']];
  document.getElementById('rb-grid').innerHTML = RB.map(([ic, title, name, text, href, c]) =>
    `<a class="rb ${c} reveal" href="${href}"><span class="rb-ic" aria-hidden="true">${circ(ic, 72)}</span><span class="rb-t">${title}</span><b>${esc(name)}</b><span class="rb-x">${esc(text)}</span></a>`).join('');

  /* ---- 5. Fact explorer ---- */
  const more = document.getElementById('more-facts'), filters = document.getElementById('fact-filters');
  const STEP = 12; let topic = 'All', list = [], shown = 0;
  const card = f => SFB.cardHTML({ href: f.href, dir: f.dir, file: f.file, alt: 'Photo: ' + f.name, badge: f.topic, badgeClass: TCLASS[f.topic], title: f.name, text: f.text });
  function addMore() {
    const batch = list.slice(shown, shown + STEP);
    grid.insertAdjacentHTML('beforeend', batch.map(card).join(''));
    shown += batch.length; more.hidden = shown >= list.length; SFB.observe(grid);
  }
  function rebuild() { list = shuffle(pool.filter(f => topic === 'All' || f.topic === topic)); grid.innerHTML = ''; shown = 0; addMore(); }
  filters.innerHTML = ['All', 'Animals', 'Plants', 'Recycling'].map(t => `<button class="chip ${TCLASS[t] || ''}" type="button" aria-pressed="${t === topic}" data-t="${t}">${t}</button>`).join('');
  filters.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    topic = b.dataset.t; filters.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); rebuild();
  });
  more.addEventListener('click', addMore);
  rebuild(); SFB.observe(document);
});
