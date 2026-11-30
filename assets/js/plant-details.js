/* =========================================================
   plant-details.js – builds the detail page from ?id=<plant id>
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('detail-root');
  const id = new URLSearchParams(location.search).get('id');
  const i = PLANTS.findIndex(p => p.id === id);
  const esc = SFB.esc;
  const singular = { 'Flowers': 'Flower', 'Trees': 'Tree', 'Herbs': 'Herb', 'Vegetables': 'Vegetable', 'Succulents and Cacti': 'Succulent / Cactus' };
  const dirOf = p => 'assets/images/plants/' + PLANT_FOLDERS[p.cat];

  if (i < 0) {
    document.title = 'Plant not found – Science Quest for Kids';
    root.innerHTML = `<section class="section"><div class="container center"><h1>Plant not found</h1>
      <p style="margin:1rem 0 1.6rem">We couldn't find that plant. Let's go back to the collection.</p>
      <a class="btn btn-primary" href="plants.html#discover">Back to Plants</a></div></section>`;
    return;
  }

  const p = PLANTS[i];
  function creditLine(x) {
    const c = x.credit || {};
    const g = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(x.name + ' plant')}`;
    const link = /^https?:\/\//.test(c.source || '') ? `<a href="${esc(c.source)}" target="_blank" rel="noopener">Image source</a>` : '';
    const info = [c.photographer ? esc(c.photographer) : '', link, c.license ? esc(c.license) : ''].filter(Boolean).join(' · ');
    return `<p class="credit-line">${info ? 'Photo: ' + info + '<br>' : ''}<a href="${g}" target="_blank" rel="noopener">Find this image on Google Images ↗</a></p>`;
  }
  const prev = PLANTS[(i - 1 + PLANTS.length) % PLANTS.length];
  const next = PLANTS[(i + 1) % PLANTS.length];
  document.title = `${p.name} – Plants Explorer | Science Quest for Kids`;

  const rel = [...PLANTS.filter(x => x.id !== p.id && x.cat === p.cat && x.plantType === p.plantType),
               ...PLANTS.filter(x => x.id !== p.id)].filter((x, k, arr) => arr.indexOf(x) === k).slice(0, 3);

  const tips = ['Water plants gently and give them the sunlight they need.',
    'Plant flowers that feed bees and butterflies in your school or home garden.',
    'Never pick or dig up plants from parks and protected forests.',
    'Reuse old containers as plant pots and turn fallen leaves into compost.'];

  const rows = [['Common Name', p.name], ['Scientific Name', p.sci], ['Color', p.color], ['Category', p.category],
    ['Habitat', p.habitat], ['Location', p.location], ['Plant Type', p.plantType]];

  root.innerHTML = `
  <section class="page-hero plants leafy">
    <div class="container">
      <p class="crumbs"><a href="index.html">Home</a> › <a href="plants.html">Plants</a> › ${esc(p.name)}</p>
      <div class="detail-head">
        <div class="hero-anim"><div class="detail-photo">${SFB.img(dirOf(p), p.image, 'Photo of ' + p.name).replace('loading="lazy"', 'loading="eager"')}</div>${creditLine(p)}</div>
        <div class="hero-anim d2">
          <span class="badge">${esc(singular[p.cat] || p.cat)}</span>
          <h1>${esc(p.name)}</h1>
          <p class="sci">${esc(p.sci)}</p>
          <p class="lead" style="color:var(--muted)">${esc(p.short)}</p>
          <div class="cta-row"><a class="btn btn-primary" href="plants.html#discover">← Back to Plants</a></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-bottom:1rem">
    <div class="container"><div class="grid-4">
      <article class="card stat-card reveal"><h3>Color</h3><p>${esc(p.color)}</p></article>
      <article class="card stat-card reveal"><h3>Habitat</h3><p>${esc(p.habitat)}</p></article>
      <article class="card stat-card reveal"><h3>Where to find it</h3><p>${esc(p.location)}</p></article>
      <article class="card stat-card reveal"><h3>Plant type</h3><p>${esc(p.plantType)}</p></article>
    </div></div>
  </section>

  <section class="section" style="padding-bottom:1rem">
    <div class="container" style="max-width:820px">
      <div class="section-head reveal"><span class="eyebrow">Plant Facts</span><h2>${esc(p.name)} at a Glance</h2></div>
      <table class="pm-table reveal"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
    </div>
  </section>

  <section class="section">
    <div class="container split">
      <div class="reveal"><span class="eyebrow">About This Plant</span><h2>Meet the ${esc(p.name)}</h2><p style="margin-top:1rem">${esc(p.about)}</p></div>
      <div class="reveal"><span class="eyebrow">Did You Know?</span><h2>Fun Facts</h2>
        <ul class="fact-list" style="margin-top:1rem">${p.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>
    </div>
  </section>

  <section class="section bg-mint leafy">
    <div class="container split">
      <article class="card info-card reveal"><div class="ico">${SFB.ICONS.globe}</div><h2 style="font-size:1.5rem">Importance in Nature</h2><p>${esc(p.importance)}</p></article>
      <article class="card info-card sky reveal"><div class="ico">${SFB.ICONS.heart}</div><h2 style="font-size:1.5rem">How You Can Help Plants</h2>
        <ul class="tip-list">${tips.map(t => `<li>${t}</li>`).join('')}</ul></article>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head reveal"><span class="eyebrow">Explore More Plants</span><h2>You Might Also Like</h2></div>
      <div class="grid-3" id="related"></div>
      <div class="pager">
        <a class="btn btn-light" href="plant-details.html?id=${prev.id}">← Previous: ${esc(prev.name)}</a>
        <a class="btn btn-light" href="plants.html#discover">Back to Plants</a>
        <a class="btn btn-primary" href="plant-details.html?id=${next.id}">Next: ${esc(next.name)} →</a>
      </div>
    </div>
  </section>`;

  document.getElementById('related').innerHTML = rel.map(r => SFB.cardHTML({
    href: `plant-details.html?id=${r.id}`, dir: dirOf(r), file: r.image, alt: 'Photo of ' + r.name,
    badge: singular[r.cat] || r.cat, title: r.name, text: r.short })).join('');
  SFB.observe(root);
  window.scrollTo(0, 0);
});
