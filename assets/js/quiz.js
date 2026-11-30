/* =========================================================
   quiz.js – 10-question animal quiz
   Answers are shuffled each attempt. The correct answer is only
   revealed AFTER the student chooses.
   ========================================================= */
(function () {
  const QUESTIONS = [
    { q: 'Which animal is the tallest land animal?', a: 'Giraffe', w: ['Elephant', 'Zebra', 'Kangaroo'],
      e: 'Giraffes can grow up to about 5 meters tall, which lets them eat leaves from the tops of trees.' },
    { q: 'Which of these animals is a mammal that lives in the ocean?', a: 'Dolphin', w: ['Penguin', 'Sea turtle', 'Butterfly'],
      e: 'Dolphins breathe air, are warm-blooded and feed milk to their babies, so they are mammals.' },
    { q: 'What do giant pandas mostly eat?', a: 'Bamboo', w: ['Fish', 'Insects', 'Fruit'],
      e: 'Almost all of a giant panda\'s diet is bamboo. They eat it for many hours each day.' },
    { q: 'Where does a baby kangaroo (joey) grow after it is born?', a: 'In its mother\'s pouch', w: ['In a burrow', 'In a tree', 'In a nest'],
      e: 'Kangaroos are marsupials. A tiny joey crawls into the pouch and stays there to grow.' },
    { q: 'Which bird can turn its head about 270 degrees?', a: 'Owl', w: ['Eagle', 'Penguin', 'Peacock'],
      e: 'Owls cannot move their eyes much, so they turn their heads instead.' },
    { q: 'What is the correct order of a butterfly\'s life stages?', a: 'Egg → caterpillar → chrysalis → butterfly',
      w: ['Egg → chrysalis → caterpillar → butterfly', 'Caterpillar → egg → butterfly → chrysalis', 'Butterfly → egg → chrysalis → caterpillar'],
      e: 'This change is called complete metamorphosis. The caterpillar becomes a chrysalis before turning into a butterfly.' },
    { q: 'Which aquatic animal has eight arms and three hearts?', a: 'Octopus', w: ['Starfish', 'Jellyfish', 'Seahorse'],
      e: 'An octopus has eight arms, three hearts and blue blood. It can also change color to hide.' },
    { q: 'Where do emperor penguins live?', a: 'Antarctica', w: ['The Sahara Desert', 'The Amazon rainforest', 'The African savanna'],
      e: 'Emperor penguins live on the ice and in the cold sea around Antarctica.' },
    { q: 'What is a group of lions called?', a: 'A pride', w: ['A pack', 'A herd', 'A flock'],
      e: 'Lions live in family groups called prides. Wolves live in packs, and zebras in herds.' },
    { q: 'Which animal is the largest living land animal?', a: 'Elephant', w: ['Giraffe', 'Polar bear', 'Lion'],
      e: 'African elephants are the largest land animals. Giraffes are taller, but elephants are much heavier.' }
  ];

  const root = document.getElementById('quiz');
  const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = SFB.esc;
  let idx, score, order;

  function start() {
    root.innerHTML = `<div class="start-card result">
      <h2>Are you ready?</h2>
      <p style="margin-top:.6rem">Answer 10 multiple-choice questions about animals. After each answer you will see an explanation.</p>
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
    const msg = score >= 9 ? 'Outstanding! You are an animal expert!' : score >= 7 ? 'Great job! You know a lot about animals.' :
      score >= 5 ? 'Good effort! Explore the animals again to learn more.' : 'Keep exploring! Every scientist starts somewhere.';
    root.innerHTML = `<div class="result">
      <div class="score-ring" style="--pct:${pct}"><span>${score}/${order.length}</span></div>
      <h2>${msg}</h2><p style="margin-top:.6rem">You answered ${score} out of ${order.length} questions correctly.</p>
      <div class="cta-row"><button class="btn btn-primary" id="retry">Retry Quiz</button><a class="btn btn-light" href="animals.html">Back to Animals</a></div></div>`;
    document.getElementById('retry').addEventListener('click', begin);
  }

  document.addEventListener('DOMContentLoaded', start);
})();
