/* =========================================================
   animal-details.js – builds the detail page from ?id=<animal id>
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const DIR = 'assets/images/animals';
  const root = document.getElementById('detail-root');
  const id = new URLSearchParams(location.search).get('id');
  const i = ANIMALS.findIndex(a => a.id === id);
  const singular = { Mammals: 'Mammal', Birds: 'Bird', Aquatic: 'Aquatic', Insects: 'Insect' };
  const esc = SFB.esc;

  if (i < 0) {
    document.title = 'Animal not found – Science Quest for Kids';
    root.innerHTML = `<section class="section"><div class="container center"><h1>Animal not found</h1>
      <p style="margin:1rem 0 1.6rem">We couldn't find that animal. Let's go back to the collection.</p>
      <a class="btn btn-primary" href="animals.html">Back to Animals</a></div></section>`;
    return;
  }

  const a = ANIMALS[i];
  function creditLine(x) {
    const c = x.credit || {};
    const g = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(x.name + ' animal')}`;
    const link = /^https?:\/\//.test(c.source || '') ? `<a href="${esc(c.source)}" target="_blank" rel="noopener">Image source</a>` : esc(c.source || '');
    const info = [c.photographer ? esc(c.photographer) : '', link, c.license ? esc(c.license) : ''].filter(Boolean).join(' · ');
    return `<p class="credit-line">${info ? 'Photo: ' + info + '<br>' : ''}<a href="${g}" target="_blank" rel="noopener">Find this image on Google Images ↗</a></p>`;
  }
  const prev = ANIMALS[(i - 1 + ANIMALS.length) % ANIMALS.length];
  const next = ANIMALS[(i + 1) % ANIMALS.length];
  document.title = `${a.name} – Animal Explorer | Science Quest for Kids`;

  // Related: same habitat group first, then same classification, then neighbours
  const rel = [...ANIMALS.filter(x => x.id !== a.id && x.biome === a.biome),
               ...ANIMALS.filter(x => x.id !== a.id && x.cat === a.cat && x.biome !== a.biome),
               ...ANIMALS.filter(x => x.id !== a.id)]
    .filter((x, k, arr) => arr.indexOf(x) === k).slice(0, 3);

  const tips = ['Learn about wildlife and share what you discover with friends and family.',
    'Keep natural places clean. Never leave litter in forests, parks, rivers or beaches.',
    'Reduce, reuse and recycle to cut down on pollution that harms animals.',
    'Never buy products made from endangered animals, and respect wildlife from a distance.'];

  root.innerHTML = `
  <section class="page-hero animals leafy">
    <div class="container">
      <p class="crumbs"><a href="index.html">Home</a> › <a href="animals.html">Animals</a> › ${esc(a.name)}</p>
      <div class="detail-head">
        <div class="hero-anim"><div class="detail-photo">${SFB.img(DIR, a.image, 'Photo of a ' + a.name.toLowerCase()).replace('loading="lazy"', 'loading="eager"')}</div>${creditLine(a)}</div>
        <div class="hero-anim d2">
          <span class="badge ${a.cat.toLowerCase()}">${singular[a.cat] || a.cat}</span>
          <h1>${esc(a.name)}</h1>
          <p class="sci">${esc(a.sci)}</p>
          <p class="lead" style="color:var(--muted)">${esc(a.short)}</p>
          <div class="cta-row"><a class="btn btn-primary" href="animals.html">← Back to Animals</a></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-bottom:1rem">
    <div class="container"><div class="grid-4">
      <article class="card stat-card reveal"><h3>Habitat</h3><p>${esc(a.habitat)}</p></article>
      <article class="card stat-card reveal"><h3>Diet</h3><p>${esc(a.diet)}</p></article>
      <article class="card stat-card reveal"><h3>Classification</h3><p>${singular[a.cat] || a.cat} · ${esc(a.type)}</p></article>
      <article class="card stat-card reveal"><h3>Typical lifespan</h3><p>${esc(a.life)}</p></article>
    </div></div>
  </section>

  <section class="section">
    <div class="container split">
      <div class="reveal"><span class="eyebrow">About This Animal</span><h2>Meet the ${esc(a.name)}</h2><p style="margin-top:1rem">${esc(a.about)}</p></div>
      <div class="reveal"><span class="eyebrow">Did You Know?</span><h2>Fun Facts</h2>
        <ul class="fact-list" style="margin-top:1rem">${a.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>
    </div>
  </section>

  <section class="section bg-mint leafy">
    <div class="container split">
      <article class="card info-card reveal"><div class="ico">${SFB.ICONS.globe}</div><h2 style="font-size:1.5rem">Importance in Nature</h2><p>${esc(a.importance)}</p></article>
      <article class="card info-card sky reveal"><div class="ico">${SFB.ICONS.heart}</div><h2 style="font-size:1.5rem">Conservation</h2><p>${esc(a.conservation)}</p>
        ${a.status ? `<span class="status-pill">Conservation status: ${esc(a.status)}</span>` : ''}
        <ul class="tip-list">${tips.map(t => `<li>${t}</li>`).join('')}</ul></article>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head reveal"><span class="eyebrow">Explore More Animals</span><h2>You Might Also Like</h2></div>
      <div class="grid-3" id="related"></div>
      <div class="pager">
        <a class="btn btn-light" href="animal-details.html?id=${prev.id}">← Previous: ${esc(prev.name)}</a>
        <a class="btn btn-light" href="animals.html">Back to Animals</a>
        <a class="btn btn-primary" href="animal-details.html?id=${next.id}">Next: ${esc(next.name)} →</a>
      </div>
    </div>
  </section>`;

  document.getElementById('related').innerHTML = rel.map(r => SFB.cardHTML({
    href: `animal-details.html?id=${r.id}`, dir: DIR, file: r.image, alt: 'Photo of a ' + r.name.toLowerCase(),
    badge: singular[r.cat] || r.cat, badgeClass: r.cat.toLowerCase(), title: r.name, text: r.short })).join('');
  SFB.observe(root);
  window.scrollTo(0, 0);
});
