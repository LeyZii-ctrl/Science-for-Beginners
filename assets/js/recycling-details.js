/* =========================================================
   recycling-details.js – builds the detail page from ?id=<item id>
   Shows: photo, how to recycle, what it becomes, fun fact,
   3 reuse ideas, related items and previous/next buttons.
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('detail-root');
  const id = new URLSearchParams(location.search).get('id');
  const i = RECYCLING_ITEMS.findIndex(x => x.id === id);
  const esc = SFB.esc;
  const dirOf = x => 'assets/images/recycling/' + RECYCLING_FOLDERS[x.cat];
  const card = x => SFB.cardHTML({
    href: `recycling-details.html?id=${x.id}`, dir: dirOf(x), file: x.image, alt: 'Photo of ' + x.name,
    badge: x.cat, title: x.name, text: x.short });

  if (i < 0) {
    document.title = 'Item not found – Science Quest for Kids';
    root.innerHTML = `<section class="section"><div class="container center"><h1>Item not found</h1>
      <p style="margin:1rem 0 1.6rem">We couldn't find that item. Let's go back to the recycling list.</p>
      <a class="btn btn-primary" href="recycling.html#materials-section">Back to Recycling</a></div></section>`;
    return;
  }

  const r = RECYCLING_ITEMS[i];
  const prev = RECYCLING_ITEMS[(i - 1 + RECYCLING_ITEMS.length) % RECYCLING_ITEMS.length];
  const next = RECYCLING_ITEMS[(i + 1) % RECYCLING_ITEMS.length];
  document.title = `${r.name} – Recycling | Science Quest for Kids`;

  const mat = RECYCLING_MATERIALS.find(m => m.name.toLowerCase().indexOf(r.cat.toLowerCase()) === 0);
  const rel = [...RECYCLING_ITEMS.filter(x => x.id !== r.id && x.cat === r.cat),
               ...RECYCLING_ITEMS.filter(x => x.id !== r.id)].filter((x, k, a) => a.indexOf(x) === k).slice(0, 3);

  function creditLine(x) {
    const c = x.credit || {};
    const g = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(x.name + ' recycling')}`;
    const link = /^https?:\/\//.test(c.source || '') ? `<a href="${esc(c.source)}" target="_blank" rel="noopener">Image source</a>` : '';
    const info = [c.photographer ? esc(c.photographer) : '', link, c.license ? esc(c.license) : ''].filter(Boolean).join(' · ');
    return `<p class="credit-line">${info ? 'Photo: ' + info + '<br>' : ''}<a href="${g}" target="_blank" rel="noopener">Find this image on Google Images ↗</a></p>`;
  }

  root.innerHTML = `
  <section class="page-hero recycling leafy cat-hero-${r.cat.toLowerCase()}">
    <div class="container">
      <p class="crumbs"><a href="index.html">Home</a> › <a href="recycling.html">Recycling</a> › ${esc(r.cat)} › ${esc(r.name)}</p>
      <div class="detail-head">
        <div class="hero-anim"><div class="detail-photo">${SFB.img(dirOf(r), r.image, 'Photo of ' + r.name).replace('loading="lazy"', 'loading="eager"')}</div>${creditLine(r)}</div>
        <div class="hero-anim d2 rc rc-${r.cat.toLowerCase()}">
          <span class="badge">${esc(r.cat)}</span>
          <h1>${esc(r.name)}</h1>
          <p class="lead" style="color:var(--muted)">${esc(r.short)}</p>
          <div class="cta-row"><a class="btn btn-primary" style="background:var(--teal)" href="recycling.html#materials-section">← Back to Recycling</a><a class="btn btn-light" href="#reuse">See Reuse Ideas</a></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-bottom:1rem">
    <div class="container"><div class="grid-3">
      <article class="card stat-card reveal"><h3>Material</h3><p>${esc(r.cat)}${mat ? ' · ' + esc(mat.text) : ''}</p></article>
      <article class="card stat-card reveal"><h3>How to recycle it</h3><p>${esc(r.tip)}</p></article>
      <article class="card stat-card reveal"><h3>It can become</h3><p>${esc(r.becomes)}</p></article>
    </div></div>
  </section>

  <section class="section" style="padding-bottom:1rem">
    <div class="container split">
      <div class="reveal"><span class="eyebrow" style="color:var(--teal)">Did You Know?</span><h2>Fun Fact</h2>
        <ul class="fact-list" style="margin-top:1rem"><li>${esc(r.fact)}</li></ul></div>
      <article class="card info-card sky reveal"><div class="ico">${SFB.ICONS.recycle}</div><h2 style="font-size:1.5rem">Reduce and Reuse First</h2>
        <p>Recycling is great, but using less and reusing things is even better. Try one of the reuse ideas below before you put this item in the bin.</p></article>
    </div>
  </section>

  <section class="section bg-mint leafy" id="reuse">
    <div class="container">
      <div class="section-head reveal"><span class="eyebrow" style="color:var(--teal)">Give It a Second Life</span><h2>${r.ideas.length} Ways to Reuse ${esc(r.name)}</h2>
        <p>Clean the item first. Items marked “Ask a grown-up” need scissors, glue or sharp edges, so have an adult help.</p></div>
      <div class="idea-grid">${r.ideas.map((d, k) => { const cid = craftIdFor(r.id, d.n || k + 1); return `
        <article class="card idea-card reveal">
          <div class="idea-pic">${SFB.img('assets/images/crafts', cid + '.jpg', d.t + ' made from ' + r.name)}</div>
          <span class="idea-num" aria-hidden="true">${k + 1}</span>
          <h3>${esc(d.t)}</h3>
          <span class="${d.adult ? 'helper-pill' : 'free-pill'}">${d.adult ? 'Ask a grown-up to help' : 'Safe to try on your own'}</span>
          <p>${esc(d.how)}</p>
          <a class="btn btn-sm btn-primary try-btn" style="background:var(--teal)" href="craft-corner.html#${cid}">TRY IT<span class="sr-only"> – ${esc(d.t)} in the Craft Corner</span></a></article>`; }).join('')}</div>
      <p class="safety-note">Safety first: always wash items before you reuse them, and never use a real flame in a jar or bottle.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head reveal"><span class="eyebrow" style="color:var(--teal)">Explore More</span><h2>You Might Also Like</h2></div>
      <div class="grid-3" id="related"></div>
      <div class="pager">
        <a class="btn btn-light" href="recycling-details.html?id=${prev.id}">← Previous: ${esc(prev.name)}</a>
        <a class="btn btn-light" href="recycling.html#materials-section">Back to Recycling</a>
        <a class="btn btn-primary" style="background:var(--teal)" href="recycling-details.html?id=${next.id}">Next: ${esc(next.name)} →</a>
      </div>
      <div class="cta-row" style="justify-content:center;margin-top:1.6rem"><a class="btn btn-primary" href="recycling-quiz.html">Take the Recycling Quiz</a></div>
    </div>
  </section>`;

  document.getElementById('related').innerHTML = rel.map(card).join('');
  SFB.observe(root);
  window.scrollTo(0, 0);
});
