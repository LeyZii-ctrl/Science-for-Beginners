/* =========================================================
   quiz.js – 10-question plant quiz
   Answers are shuffled each attempt. The correct answer is only
   revealed AFTER the student chooses.
   ========================================================= */
(function () {
  const QUESTIONS = [
    { q: 'Which plant is the national flower of the Philippines?', a: 'Sampaguita', w: ['Gumamela', 'Santan', 'Waling-waling'],
      e: 'Sampaguita is the national flower of the Philippines. Its small white flowers smell sweet and are made into garlands.' },
    { q: 'Which tree is the national tree of the Philippines?', a: 'Narra', w: ['Mango', 'Coconut', 'Acacia'],
      e: 'Narra is the national tree. Its reddish wood is strong, and its yellow flowers smell sweet.' },
    { q: 'What do plants use sunlight, water and air to make?', a: 'Their own food', w: ['Bird food', 'Soil', 'Rain'],
      e: 'This process is called photosynthesis. Plants use light energy to turn water and carbon dioxide into food.' },
    { q: 'Which tree is called the tree of life because so many of its parts are useful?', a: 'Coconut', w: ['Narra', 'Balete', 'Mahogany'],
      e: 'People use coconut water, meat, oil, leaves and wood, so almost every part is useful.' },
    { q: 'Which flower turns its head to follow the sun when it is young?', a: 'Sunflower', w: ['Orchid', 'Rosal', 'Kalachuchi'],
      e: 'Young sunflowers follow the sun across the sky each day.' },
    { q: 'Which part of the carrot plant do we eat?', a: 'The root', w: ['The flower', 'The seed', 'The stem'],
      e: 'The orange part of a carrot is a root that grows under the soil.' },
    { q: 'What are the colorful, paper-like parts of a bougainvillea called?', a: 'Bracts', w: ['Roots', 'Thorns', 'Seeds'],
      e: 'The bracts look like petals, but the real flowers are the tiny white parts in the middle.' },
    { q: 'Which plant stores water in thick, fleshy leaves?', a: 'Aloe vera', w: ['Basil', 'Cabbage', 'Gumamela'],
      e: 'Aloe vera is a succulent. Its thick leaves hold water and a clear gel.' },
    { q: 'Which of these is really a fruit but is used like a vegetable in cooking?', a: 'Tomato', w: ['Carrot', 'Pechay', 'Cabbage'],
      e: 'A tomato grows from a flower and holds seeds, so it is a fruit.' },
    { q: 'Why do cacti have spines?', a: 'To protect the plant and save water', w: ['To help it swim', 'To make it taste sweet', 'To hold up its flowers'],
      e: 'Cactus spines are changed leaves. They protect the plant from animals and help it lose less water.' }
  ];

  const root = document.getElementById('quiz');
  const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = SFB.esc;
  let idx, score, order;

  function start() {
    root.innerHTML = `<div class="start-card result">
      <h2>Are you ready?</h2>
      <p style="margin-top:.6rem">Answer 10 multiple-choice questions about plants. After each answer you will see an explanation.</p>
      <ul><li>10 questions</li><li>4 choices each</li><li>Instant feedback</li></ul>
      <button class="btn btn-primary" id="begin">Start Quiz</button></div>`;
    document.getElementById('begin').addEventListener('click', begin);
  }

  function begin() { idx = 0; score = 0; order = QUESTIONS.map(q => ({ ...q, opts: shuffle([q.a, ...q.w]) })); render(); }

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
    const msg = score >= 9 ? 'Outstanding! You are a plant expert!' : score >= 7 ? 'Great job! You know a lot about plants.' :
      score >= 5 ? 'Good effort! Explore the plants again to learn more.' : 'Keep exploring! Every scientist starts somewhere.';
    root.innerHTML = `<div class="result">
      <div class="score-ring" style="--pct:${pct}"><span>${score}/${order.length}</span></div>
      <h2>${msg}</h2><p style="margin-top:.6rem">You answered ${score} out of ${order.length} questions correctly.</p>
      <div class="cta-row"><button class="btn btn-primary" id="retry">Retry Quiz</button><a class="btn btn-light" href="plants.html">Back to Plants</a></div></div>`;
    document.getElementById('retry').addEventListener('click', begin);
  }

  document.addEventListener('DOMContentLoaded', start);
})();
