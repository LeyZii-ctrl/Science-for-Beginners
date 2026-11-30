/* =========================================================
   recycling-quiz.js – 10-question recycling quiz
   There are 16 questions in the bank. Each attempt picks 10 at
   random, and the answers are shuffled every time. The correct
   answer is only revealed AFTER the student chooses.
   To add a question: copy one line and change q (question),
   a (right answer), w (3 wrong answers) and e (explanation).
   ========================================================= */
(function () {
  const PER_QUIZ = 10;
  const BANK = [
    { q: 'Which of the 3 R\'s should you try first?', a: 'Reduce', w: ['Reuse', 'Recycle', 'Replace'],
      e: 'Reduce comes first because making less waste helps the planet the most. Then reuse, then recycle.' },
    { q: 'What should you do to a bottle, can or jar before you recycle it?', a: 'Rinse it and empty it', w: ['Fill it with water and seal it', 'Paint it a new color', 'Leave the food inside'],
      e: 'Clean, empty items are easier to recycle. Dirty items can spoil a whole batch.' },
    { q: 'Which material can be melted and recycled many times without losing its quality?', a: 'Glass', w: ['Wet paper', 'Foam cups', 'Candy wrappers'],
      e: 'Glass can be melted and made into new glass again and again. Aluminum can too!' },
    { q: 'What simple test can tell a steel can from an aluminum can?', a: 'Try a magnet', w: ['Smell it', 'Shake it', 'Look at the label color'],
      e: 'A magnet sticks to steel but not to aluminum, so it is a handy sorting test.' },
    { q: 'Most water and soda bottles show which number inside the recycling triangle?', a: '1 (PET)', w: ['3 (PVC)', '6 (PS)', '7 (Other)'],
      e: 'Number 1 is PET plastic. It is widely recycled into new bottles and polyester fibers.' },
    { q: 'What should you do with the greasy bottom of a pizza box?', a: 'Put it in the compost or residual bin', w: ['Put it in the paper bin', 'Rinse it under the tap and recycle it', 'Put it with the glass'],
      e: 'Grease soaks into paper fibers and makes them hard to recycle. Tear off the clean top and recycle only that.' },
    { q: 'Why do you poke holes in the bottom of a bottle plant pot?', a: 'So extra water can drain out', w: ['To make it lighter', 'So bugs can come in', 'To make it look nice'],
      e: 'Drainage holes let extra water out so the roots do not rot. Roots need both water and air.' },
    { q: 'Which of these goes in the biodegradable (compost) bin?', a: 'Banana peels and dead leaves', w: ['Batteries', 'Glass bottles', 'Shiny snack wrappers'],
      e: 'Plant waste like peels and leaves rots naturally and can be turned into compost for plants.' },
    { q: 'Where should used batteries go?', a: 'A special collection point', w: ['The paper bin', 'The compost pile', 'The glass bin'],
      e: 'Batteries are special waste. They contain chemicals, so they need a proper drop-off point.' },
    { q: 'In the Philippines, which month is Zero Waste Month?', a: 'January', w: ['June', 'September', 'December'],
      e: 'January is Zero Waste Month, a good time to start new recycling habits.' },
    { q: 'What does the Philippine law RA 9003 ask communities to do with their waste?', a: 'Separate it at the source', w: ['Burn it in open fields', 'Bury it in rivers', 'Send it all to one pile'],
      e: 'The Ecological Solid Waste Management Act of 2000 asks communities to separate waste at the source, at home, school and work.' },
    { q: 'Why are glass bottles sometimes sorted by color?', a: 'The color of new glass depends on what is melted', w: ['Dark glass is heavier than clear glass', 'Clear glass floats in water', 'It just looks neater'],
      e: 'Glass keeps the color it is melted with, so some centers keep clear, green and brown glass apart.' },
    { q: 'What is an ecobrick?', a: 'A bottle packed tightly with clean, dry plastic', w: ['A brick made of cardboard', 'A block of glass', 'A metal can full of sand'],
      e: 'Stuffing clean, dry wrappers into a bottle until it is hard makes a block that can be used for building.' },
    { q: 'Which paper can be recycled?', a: 'Clean, dry newspaper', w: ['A soggy paper towel', 'A greasy food wrapper', 'A used tissue'],
      e: 'Paper should be clean and dry. Wet or greasy paper is hard to turn into new paper.' },
    { q: 'What does the recycling symbol with three chasing arrows tell you?', a: 'The item can be recycled or is made from recycled material', w: ['The item is made of glass', 'The item must go in the compost bin', 'The item is too dirty to use'],
      e: 'The three arrows show a loop: materials are collected, made into something new and used again.' },
    { q: 'Making a can from recycled aluminum uses about how much less energy than making it from raw ore?', a: 'About 95% less', w: ['About 5% less', 'About 10% less', 'No difference'],
      e: 'Recycling aluminum saves a huge amount of energy, which is why recycling cans is so helpful.' }
  ];

  const root = document.getElementById('quiz');
  const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = SFB.esc;
  let idx, score, order;

  function start() {
    root.innerHTML = `<div class="start-card result">
      <h2>Are you ready?</h2>
      <p style="margin-top:.6rem">Answer ${PER_QUIZ} multiple-choice questions about recycling. After each answer you will see an explanation.</p>
      <ul><li>${PER_QUIZ} questions</li><li>4 choices each</li><li>Instant feedback</li></ul>
      <button class="btn btn-primary" style="background:var(--teal)" id="begin">Start Quiz</button></div>`;
    document.getElementById('begin').addEventListener('click', begin);
  }

  function begin() {
    idx = 0; score = 0;
    order = shuffle(BANK).slice(0, PER_QUIZ).map(q => ({ ...q, opts: shuffle([q.a, ...q.w]) }));
    render();
  }

  function render() {
    const q = order[idx];
    root.innerHTML = `
      <div class="quiz-top"><span>Question ${idx + 1} of ${order.length}</span><span>Score: ${score}</span></div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${order.length}" aria-valuenow="${idx}" aria-label="Quiz progress"><div></div></div>
      <h2 class="q-text" id="q-text" tabindex="-1">${esc(q.q)}</h2>
      <div class="options" role="group" aria-labelledby="q-text">
        ${q.opts.map((o, k) => `<button class="option" type="button" data-v="${esc(o)}"><span class="key">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}
      </div>
      <div id="fb"></div>
      <div class="quiz-actions"><button class="btn btn-primary" id="next" hidden>${idx === order.length - 1 ? 'See My Score' : 'Next Question'}</button></div>`;
    requestAnimationFrame(() => { root.querySelector('.progress div').style.width = (idx / order.length * 100) + '%'; });
    root.querySelector('.options').addEventListener('click', choose);
    document.getElementById('next').addEventListener('click', () => { idx++; idx < order.length ? render() : finish(); });
    document.getElementById('q-text').focus({ preventScroll: true });
  }

  function choose(e) {
    const btn = e.target.closest('.option'); if (!btn) return;
    const q = order[idx], right = btn.dataset.v === q.a;
    if (right) score++;
    root.querySelectorAll('.option').forEach(o => {
      o.disabled = true;
      if (o.dataset.v === q.a) o.classList.add('correct');
      else if (o === btn) o.classList.add('wrong');
      else o.classList.add('dim');
    });
    document.getElementById('fb').innerHTML = right
      ? `<div class="feedback good" role="status"><b>Correct!</b> ${esc(q.e)}</div>`
      : `<div class="feedback bad" role="status"><b>Not quite.</b> The correct answer is <b>${esc(q.a)}</b>. ${esc(q.e)}</div>`;
    root.querySelector('.progress div').style.width = ((idx + 1) / order.length * 100) + '%';
    const next = document.getElementById('next'); next.hidden = false; next.focus({ preventScroll: false });
  }

  function finish() {
    const pct = Math.round(score / order.length * 100);
    const msg = score >= 9 ? 'Outstanding! You are a recycling champion!' : score >= 7 ? 'Great job! You know a lot about recycling.' :
      score >= 5 ? 'Good effort! Explore the recycling items again to learn more.' : 'Keep exploring! Every eco hero starts somewhere.';
    root.innerHTML = `<div class="result">
      <div class="score-ring" style="--pct:${pct}"><span>${score}/${order.length}</span></div>
      <h2>${msg}</h2><p style="margin-top:.6rem">You answered ${score} out of ${order.length} questions correctly.</p>
      <div class="cta-row"><button class="btn btn-primary" id="retry">Try New Questions</button><a class="btn btn-light" href="recycling.html">Back to Recycling</a></div></div>`;
    document.getElementById('retry').addEventListener('click', begin);
  }

  document.addEventListener('DOMContentLoaded', start);
})();
