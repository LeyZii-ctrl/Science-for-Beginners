/* =========================================================
   plants.js – Plants page: category filters + cards (Learn More -> plant-details.html)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('plant-grid');
  if (!grid || typeof PLANTS === 'undefined') return;
  const filters = document.getElementById('plant-filters');
  const count = document.getElementById('plant-count');
  const soon = document.getElementById('plants-soon');
  const soonText = document.getElementById('soon-text');
  const singular = { 'Flowers': 'Flower', 'Trees': 'Tree', 'Herbs': 'Herb', 'Vegetables': 'Vegetable', 'Succulents and Cacti': 'Succulent / Cactus' };

  grid.innerHTML = PLANTS.map(p => SFB.cardHTML({
    href: `plant-details.html?id=${p.id}`, dir: 'assets/images/plants/' + PLANT_FOLDERS[p.cat], file: p.image,
    alt: 'Photo of ' + p.name, badge: singular[p.cat] || p.cat, title: p.name, text: p.short })).join('');
  const cards = [...grid.children];

  const cats = ['All Plants', ...PLANT_CATEGORIES];
  let active = 'All Plants';
  filters.innerHTML = cats.map(c => `<button class="chip" type="button" aria-pressed="${c === active}" data-cat="${c}">${c}</button>`).join('');

  function apply() {
    let shown = 0;
    PLANTS.forEach((p, i) => { const ok = active === 'All Plants' || p.cat === active; cards[i].hidden = !ok; if (ok) shown++; });
    soon.hidden = shown !== 0;
    if (shown === 0) soonText.textContent = `${active} are coming soon!`;
    count.textContent = shown ? `Showing ${shown} of ${PLANTS.length} plants` : '';
    SFB.observe(grid);
  }
  filters.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    active = b.dataset.cat;
    filters.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b));
    apply();
  });
  apply();
});
