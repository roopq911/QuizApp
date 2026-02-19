(function(){
  const questions = [
    { q: 'Which language runs in a web browser?', options: ['Java', 'C', 'Python', 'JavaScript'], a: 3 },
    { q: 'Which company developed the React library?', options: ['Google', 'Facebook', 'Microsoft', 'Amazon'], a: 1 },
    { q: 'What does CSS stand for?', options: ['Cascading Style Sheets','Computer Style Sheets','Creative Style System','Colorful Style Sheet'], a: 0 },
    { q: 'Which HTML tag is used to include JavaScript?', options: ['<script>','<js>','<javascript>','<code>'], a: 0 },
    { q: 'Which symbol is used for comments in JavaScript?', options: ['//','/* */','Both','None'], a: 2 }
  ];

  let current = 0;
  let score = 0;
  let selected = null;

  const el = id => document.getElementById(id);
  const questionEl = el('question');
  const optionsEl = el('options');
  const currentEl = el('current');
  const totalEl = el('total');
  const nextBtn = el('nextBtn');
  const restartBtn = el('restartBtn');
  const resultEl = el('result');

  totalEl.textContent = questions.length;

  function loadQuestion(){
    selected = null;
    const q = questions[current];
    currentEl.textContent = current + 1;
    questionEl.textContent = q.q;
    optionsEl.innerHTML = '';
    q.options.forEach((opt, idx)=>{
      const li = document.createElement('li');
      li.tabIndex = 0;
      li.textContent = opt;
      li.dataset.index = idx;
      li.addEventListener('click', ()=>selectOption(li));
      li.addEventListener('keypress', e=>{ if(e.key==='Enter') selectOption(li); });
      optionsEl.appendChild(li);
    });
    // hide result until finished
    resultEl.classList.add('hidden');
  }

  function selectOption(li){
    if(selected !== null) return; // prevent changing answer
    selected = Number(li.dataset.index);
    // mark selection
    Array.from(optionsEl.children).forEach(ch=>ch.classList.remove('selected'));
    li.classList.add('selected');
  }

  function showAnswer(){
    const q = questions[current];
    Array.from(optionsEl.children).forEach(ch=>{
      const idx = Number(ch.dataset.index);
      if(idx === q.a) ch.classList.add('correct');
      else if(idx === selected) ch.classList.add('wrong');
    });
  }

  nextBtn.addEventListener('click', ()=>{
    if(selected === null){ alert('Please select an answer before proceeding.'); return }
    // check
    if(selected === questions[current].a) score++;
    showAnswer();
    // brief delay then move on
    nextBtn.disabled = true;
    setTimeout(()=>{
      nextBtn.disabled = false;
      current++;
      if(current >= questions.length){ finishQuiz(); } else { loadQuestion(); }
    }, 800);
  });

  function finishQuiz(){
    questionEl.textContent = 'Quiz complete';
    optionsEl.innerHTML = '';
    resultEl.classList.remove('hidden');
    resultEl.innerHTML = `<strong>Your score:</strong> ${score} / ${questions.length}`;
  }

  restartBtn.addEventListener('click', ()=>{
    if(!confirm('Restart the quiz?')) return;
    current = 0; score = 0; selected = null; loadQuestion();
  });

  // initialize
  loadQuestion();

})();
