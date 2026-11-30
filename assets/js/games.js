/* =========================================================
   games.js – three mini games for the Activities page
   1) Memory Match  2) Recycling Sort  3) Name That Picture
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('game-stage');
  if (!stage || typeof ANIMALS === 'undefined' || typeof PLANTS === 'undefined') return;
  const esc = SFB.esc;
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const plantItems = PLANTS.map(p => ({ name: p.name, kind: 'Plants', dir: 'assets/images/plants/' + PLANT_FOLDERS[p.cat], file: p.image }));
  const animalItems = ANIMALS.map(a => ({ name: a.name, kind: 'Animals', dir: 'assets/images/animals', file: a.image }));

  /* ---------- 1. Memory Match ---------- */
  let memTimer = null;
  const PREVIEW_SECONDS = 4; /* how long all cards stay face-up at the start */
  function memory(kind) {
    clearInterval(memTimer);
    const pool = shuffle(kind === 'Animals' ? animalItems : plantItems).slice(0, 6);
    const deck = shuffle([...pool, ...pool].map((it, i) => ({ ...it, uid: i })));
    let first = null, lock = false, moves = 0, matched = 0;
    stage.innerHTML = `<div class="game-bar"><span>Topic:
        <button class="chip" type="button" data-k="Plants" aria-pressed="${kind === 'Plants'}">Plants</button>
        <button class="chip" type="button" data-k="Animals" aria-pressed="${kind === 'Animals'}">Animals</button></span>
        <span aria-live="polite">Moves: <b id="mv">0</b> · Pairs: <b id="pr">0</b>/6</span></div>
      <p class="game-help">First, all the cards flip face-up for a few seconds. Memorize them! Then find the matching pairs.</p>
      <div class="mem-grid">${deck.map((c, i) => `<button type="button" class="mem-card" data-i="${i}" aria-label="Hidden card ${i + 1}">
        <span class="mem-back" aria-hidden="true">?</span><span class="mem-front">${SFB.img(c.dir, c.file, c.name)}<small>${esc(c.name)}</small></span></button>`).join('')}</div>
      <p class="game-msg" id="gmsg" role="status"></p>`;
    stage.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => memory(b.dataset.k)));
    const cards = [...stage.querySelectorAll('.mem-card')];
    /* Preview: show every card for a few seconds so players can memorize them, then flip them back */
    const gmsg = stage.querySelector('#gmsg'); let left = PREVIEW_SECONDS;
    lock = true;
    cards.forEach((c, k) => { c.classList.add('open'); c.setAttribute('aria-label', deck[k].name); });
    gmsg.textContent = `Memorize the cards! They flip back in ${left}…`;
    memTimer = setInterval(() => {
      left--;
      if (left > 0) { gmsg.textContent = `Memorize the cards! They flip back in ${left}…`; return; }
      clearInterval(memTimer);
      cards.forEach((c, k) => { c.classList.remove('open'); c.setAttribute('aria-label', 'Hidden card ' + (k + 1)); });
      lock = false; gmsg.textContent = 'Go! Find the matching pairs.';
    }, 1000);
    cards.forEach(el => el.addEventListener('click', () => {
      const i = +el.dataset.i;
      if (lock || el.classList.contains('open')) return;
      el.classList.add('open'); el.setAttribute('aria-label', deck[i].name);
      if (first === null) { first = i; return; }
      moves++; stage.querySelector('#mv').textContent = moves;
      const a = first; first = null;
      if (deck[a].name === deck[i].name) {
        cards[a].classList.add('done'); el.classList.add('done'); matched++;
        stage.querySelector('#pr').textContent = matched;
        if (matched === 6) stage.querySelector('#gmsg').innerHTML = `You matched all pairs in <b>${moves}</b> moves! <button class="btn btn-primary btn-sm" type="button" id="again">Play again</button>`,
          stage.querySelector('#again').addEventListener('click', () => memory(kind));
      } else {
        lock = true;
        setTimeout(() => { [cards[a], el].forEach((c, k) => { c.classList.remove('open'); c.setAttribute('aria-label', 'Hidden card ' + ([a, i][k] + 1)); }); lock = false; }, 900);
      }
    }));
  }

  /* ---------- generic round-based game ---------- */
  function rounds(title, help, items, buildRound, outro) {
    let n = 0, score = 0;
    const total = items.length;
    function show() {
      const r = buildRound(items[n]);
      stage.innerHTML = `<div class="game-bar"><span>Round ${n + 1} of ${total}</span><span>Score: <b>${score}</b></span></div>
        <p class="game-help">${help}</p>${r.html}<div id="gfb" role="status"></div><button class="btn btn-primary" id="gnext" type="button" hidden>${n === total - 1 ? 'See my score' : 'Next'}</button>`;
      stage.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => {
        const right = b.dataset.v === r.answer; if (right) score++;
        stage.querySelectorAll('[data-v]').forEach(o => { o.disabled = true; o.classList.add(o.dataset.v === r.answer ? 'correct' : (o === b ? 'wrong' : 'dim')); });
        stage.querySelector('#gfb').innerHTML = `<div class="feedback ${right ? 'good' : 'bad'}">${right ? '<b>Correct!</b>' : `<b>Not quite.</b> The answer is <b>${esc(r.answer)}</b>.`} ${esc(r.note || '')}</div>`;
        const nx = stage.querySelector('#gnext'); nx.hidden = false; nx.focus();
      }));
      stage.querySelector('#gnext').addEventListener('click', () => { n++; n < total ? show() : end(); });
    }
    function end() {
      const msg = score >= total - 1 ? 'Amazing!' : score >= total * 0.6 ? 'Great job!' : 'Good try! Play again to improve.';
      stage.innerHTML = `<div class="result"><div class="score-ring" style="--pct:${Math.round(score / total * 100)}"><span>${score}/${total}</span></div>
        <h2>${msg}</h2><p>${esc(outro)}</p><div class="cta-row"><button class="btn btn-primary" id="gretry" type="button">Play again</button></div></div>`;
      stage.querySelector('#gretry').addEventListener('click', () => start(title));
    }
    show();
  }

  /* ---------- 2. Recycling Sort ---------- */
  const SORT = [
    ['Newspaper', 'Paper'], ['Cardboard box', 'Paper'], ['Egg carton', 'Paper'], ['Notebook page', 'Paper'],
    ['Water bottle', 'Plastic'], ['Shampoo bottle', 'Plastic'], ['Yogurt cup', 'Plastic'], ['Plastic container', 'Plastic'],
    ['Glass jar', 'Glass'], ['Juice bottle (glass)', 'Glass'], ['Pickle jar', 'Glass'],
    ['Soda can', 'Metal'], ['Tin can', 'Metal'], ['Aluminum foil tray', 'Metal'], ['Metal bottle cap', 'Metal']];
  const BINS = [['Paper', 'bin-paper'], ['Plastic', 'bin-plastic'], ['Glass', 'bin-glass'], ['Metal', 'bin-metal']];
  const sortGame = () => rounds('sort', 'Which bin does this item go in?', shuffle(SORT).slice(0, 8), ([name, bin]) => ({
    answer: bin, note: 'Clean, empty items are easier to recycle.',
    html: `<div class="sort-item">${esc(name)}</div><div class="bin-row">${BINS.map(([b, c]) => `<button type="button" class="bin ${c}" data-v="${b}">${b}</button>`).join('')}</div>` }),
    'Sorting your waste is a great way to protect the planet.');

  /* ---------- 3. Name That Picture ---------- */
  const picGame = () => {
    const pool = shuffle([...plantItems, ...animalItems]).slice(0, 8);
    return rounds('match', 'What is this? Choose the right name.', pool, it => {
      const same = (it.kind === 'Plants' ? plantItems : animalItems).filter(x => x.name !== it.name);
      const opts = shuffle([it.name, ...shuffle(same).slice(0, 3).map(x => x.name)]);
      return { answer: it.name, note: `This is a ${it.kind === 'Plants' ? 'plant' : 'animal'}.`,
        html: `<div class="pic-box">${SFB.img(it.dir, it.file, 'Mystery picture')}</div>
          <div class="options">${opts.map((o, k) => `<button class="option" type="button" data-v="${esc(o)}"><span class="key">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>` };
    }, 'You looked at plants and animals from our website.');
  };

  /* ---------- 4. True or False ---------- */
  const TF = [
    ['A tomato is botanically a fruit.', true, 'A tomato grows from a flower and holds seeds, so it is a fruit.'],
    ['Sunflowers only grow in the dark.', false, 'Sunflowers love sunshine, and young ones even follow the sun.'],
    ['An octopus has three hearts.', true, 'Two hearts pump blood to the gills and one pumps it to the body.'],
    ['Only female mosquitoes bite.', true, 'Females need blood to make eggs. Males drink nectar.'],
    ['Aloe vera is a cactus.', false, 'Aloe vera is a succulent. Cacti are a different plant family.'],
    ['Glass can be recycled many times.', true, 'Glass can be melted and made into new glass again and again.'],
    ['The colorful parts of bougainvillea are real petals.', false, 'They are special leaves called bracts. The real flowers are tiny and white.'],
    ['Penguins can fly high in the sky.', false, 'Penguins use their wings like flippers to swim.'],
    ['Coconuts can float across the sea.', true, 'A floating coconut can sprout on a faraway beach.'],
    ['The giraffe is the biggest land animal.', false, 'Giraffes are the tallest, but elephants are the biggest.'],
    ['Ladybugs are beetles.', true, 'Their hard red wing covers are a clue that they are beetles.'],
    ['A carrot is the root of a plant.', true, 'The orange part grows under the soil and stores sugar.']];
  const tfGame = () => rounds('tf', 'Is this statement true or false?', shuffle(TF).slice(0, 8), ([q, ok, note]) => ({
    answer: ok ? 'True' : 'False', note,
    html: `<div class="sort-item">${esc(q)}</div><div class="bin-row tf-row"><button type="button" class="bin bin-glass" data-v="True">True</button><button type="button" class="bin bin-plastic" data-v="False">False</button></div>` }),
    'Great thinking! Facts are everywhere in nature.');

  /* ---------- routing: mini-games.html (list) and mini-games.html#memory | #sort | #match (game) ---------- */
  const GAMES = { tf: ['True or False?', tfGame], memory: ['Memory Match', () => memory('Plants')], sort: ['Recycling Sort', sortGame], match: ['Match the Picture', picGame] };
  const list = document.getElementById('game-list'), view = document.getElementById('game-view'), titleEl = document.getElementById('game-title'), crumbs = document.getElementById('mg-crumbs');
  const CRUMBS = '<a href="index.html">Home</a> › Fun Zone › ';
  function start(key) { GAMES[key][1](); }
  function route() {
    clearInterval(memTimer);
    const k = location.hash.slice(1);
    document.body.classList.toggle('game-mode', !!GAMES[k]);   /* game open: hide page header text and footer */
    if (GAMES[k]) {
      list.hidden = true; view.hidden = false; titleEl.textContent = GAMES[k][0];
      if (crumbs) crumbs.innerHTML = CRUMBS + '<a href="mini-games.html">Mini Games</a> › ' + GAMES[k][0];
      document.title = GAMES[k][0] + ' – Science Quest for Kids';
      start(k); window.scrollTo(0, 0); titleEl.focus({ preventScroll: true });
    } else {
      view.hidden = true; list.hidden = false; stage.innerHTML = '';
      if (crumbs) crumbs.innerHTML = CRUMBS + 'Mini Games'; document.title = 'Mini Games – Science Quest for Kids';
    }
  }
  window.addEventListener('hashchange', route);
  route();
});
