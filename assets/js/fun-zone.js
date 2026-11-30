/* fun-zone.js – shared bits for the Fun Zone pages (Short Quizzes, Mini Games, Fun Facts, quiz pages).
   1) counts the hero numbers up   2) fills the moving belt with real photos already in assets/images
   A picture that is missing simply drops out of the belt. No emoji are used. */
(function () {
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const I = 'assets/images/';
  const SETS = {
    mix: ['animals/panda', 'plants/flowers/sunflower', 'recycling/glass/glass-jars', 'animals/owl', 'plants/trees/mango', 'recycling/metal/tin-cans',
      'animals/octopus', 'plants/herbs/basil', 'recycling/plastic/plastic-bottles', 'animals/giraffe', 'plants/vegetables/tomato', 'recycling/paper/cardboard-boxes'],
    quiz: ['animals/tiger', 'plants/flowers/orchid', 'recycling/paper/egg-cartons', 'animals/penguin', 'plants/succulents-cacti/echeveria', 'recycling/plastic/plastic-cups',
      'animals/butterfly', 'plants/trees/coconut', 'recycling/glass/glass-bottles', 'animals/koala', 'plants/vegetables/carrots', 'recycling/metal/metal-bottle-caps'],
    games: ['animals/fox', 'plants/flowers/gumamela', 'recycling/paper/newspaper-magazines', 'animals/dolphin', 'plants/herbs/lemongrass', 'recycling/plastic/plastic-jugs',
      'animals/ladybug', 'plants/trees/narra', 'recycling/metal/biscuit-tins', 'animals/elephant', 'plants/vegetables/eggplant', 'recycling/glass/cork-bottles']
  };

  document.querySelectorAll('.fz-belt-track[data-set]').forEach(track => {
    const list = SETS[track.dataset.set] || SETS.mix;
    track.innerHTML = list.concat(list).map(n =>
      `<span class="fz-belt-pic"><img src="${I}${n}.jpg" alt="" loading="lazy" decoding="async" onerror="this.parentNode.remove()"></span>`).join('');
  });

  document.querySelectorAll('.fz-stat b[data-n]').forEach(b => {
    const end = +b.dataset.n, t0 = performance.now();
    if (reduce) { b.textContent = end; return; }
    const tick = t => { const k = Math.min(1, (t - t0) / 1300); b.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
})();
