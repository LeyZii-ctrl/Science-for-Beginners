/* =========================================================
   animals.js – Animals page: cards, search, filters, Animal of the Day
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const DIR = 'assets/images/animals';
  const grid = document.getElementById('animal-grid');
  const input = document.getElementById('animal-search');
  const filters = document.getElementById('filters');
  const count = document.getElementById('result-count');
  const empty = document.getElementById('empty');
  const badgeClass = c => c.toLowerCase();
  const singular = { Mammals: 'Mammal', Birds: 'Bird', Aquatic: 'Aquatic', Insects: 'Insect' };

  document.getElementById('search-ico').innerHTML = SFB.ICONS.search;

  // Hero collage (decorative)
  [['c1', 'lion'], ['c2', 'giraffe'], ['c3', 'penguin'], ['c4', 'dolphin']].forEach(([c, id]) => {
    const a = ANIMALS.find(x => x.id === id);
    document.querySelector('#animals-collage .' + c).innerHTML =
      SFB.img(DIR, a.image, a.name).replace(/alt="[^"]*"/, 'alt=""').replace('loading="lazy"', 'loading="eager"');
  });

  // Render all cards once; filtering only toggles visibility (instant, no reloads)
  grid.innerHTML = ANIMALS.map(a => SFB.cardHTML({
    href: `animal-details.html?id=${a.id}`, dir: DIR, file: a.image, alt: 'Photo of a ' + a.name.toLowerCase(),
    badge: singular[a.cat] || a.cat, badgeClass: badgeClass(a.cat), title: a.name, text: a.short
  })).join('');
  const cards = [...grid.children];
  SFB.observe(grid);

  // Category filter buttons
  const cats = ['All Animals', ...['Mammals', 'Birds', 'Aquatic', 'Insects'].filter(c => ANIMALS.some(a => a.cat === c))];
  let active = 'All Animals';
  filters.innerHTML = cats.map(c => `<button class="chip" type="button" aria-pressed="${c === active}" data-cat="${c}">${c}</button>`).join('');

  const hay = a => [a.name, a.sci, a.cat, singular[a.cat], a.type, a.habitat, a.diet, a.short].join(' ').toLowerCase();
  const index = ANIMALS.map(hay);

  function apply() {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    ANIMALS.forEach((a, i) => {
      const ok = (active === 'All Animals' || a.cat === active) && (!q || index[i].includes(q));
      cards[i].hidden = !ok; if (ok) shown++;
    });
    empty.hidden = shown !== 0;
    count.textContent = shown === 0 ? '' : `Showing ${shown} of ${ANIMALS.length} animals`;
    SFB.observe(grid);
  }
  input.addEventListener('input', apply);
  filters.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    active = b.dataset.cat;
    filters.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b));
    apply();
  });
  apply();

  // Animal of the Day – picked by date, with a button to rotate manually
  const box = document.getElementById('featured-box');
  const day = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5);
  let f = day % ANIMALS.length;
  function showFeatured(animate) {
    const a = ANIMALS[f];
    box.innerHTML = `<a class="f-img" href="animal-details.html?id=${a.id}" aria-label="Learn more about ${SFB.esc(a.name)}">${SFB.img(DIR, a.image, 'Photo of a ' + a.name.toLowerCase())}</a>
      <div class="f-body"><span class="badge ${badgeClass(a.cat)}">${singular[a.cat] || a.cat}</span>
        <h3 style="font-size:1.9rem">${SFB.esc(a.name)}</h3><p class="sci" style="margin:0">${SFB.esc(a.sci)}</p>
        <div class="f-fact"><b>Did you know?</b> ${SFB.esc(a.facts[0])}</div>
        <div><a class="btn btn-primary" href="animal-details.html?id=${a.id}">Learn More<span class="sr-only"> about ${SFB.esc(a.name)}</span></a></div></div>`;
    box.classList.add('in');
    if (animate) { box.classList.remove('fade-swap'); void box.offsetWidth; box.classList.add('fade-swap'); }
  }
  document.getElementById('featured-next').addEventListener('click', () => { f = (f + 1) % ANIMALS.length; showFeatured(true); });
  showFeatured(false);
});
