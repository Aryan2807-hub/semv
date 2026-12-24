// Instant-feedback multiple choice. Markup: <form class="quiz"><fieldset data-answer="b" data-why="...">
//   <legend>Q</legend><label><input type="radio" name="q1" value="a"> ...</label> ... <p class="feedback"></p></fieldset></form>
document.querySelectorAll('.quiz fieldset').forEach((set) => {
  const out = set.querySelector('.feedback');
  set.addEventListener('change', (event) => {
    const correct = event.target.value === set.dataset.answer;
    out.className = 'feedback ' + (correct ? 'right' : 'wrong');
    out.textContent = (correct ? 'Correct. ' : 'Not quite. ') + (set.dataset.why || '');
  });
});
