(() => {
  'use strict';

  const target = document.getElementById('clf-sample-question');
  const question = window.itzukanIpaEditions?.['1']?.questions?.find(item => item.number === 1);
  if (!target || !question?.choices?.[question.correct] || !question.reasons?.[question.correct]) return;

  // The sample uses the existing question bank, without starting or saving a dojo round.
  const form = document.createElement('form');
  form.className = 'quiz';
  form.dataset.answer = String(question.correct);
  form.dataset.correct = question.choices[question.correct] + '。' + question.reasons[question.correct];
  form.dataset.retry = 'セール中はサーバーを増やし、終わったら減らす。需要に合わせて規模を変えられる特性を選びましょう。';

  const fieldset = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.textContent = question.prompt;
  fieldset.append(legend);
  question.choices.forEach((choice, index) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'answer';
    input.value = String(index);
    input.required = true;
    label.append(input, choice);
    fieldset.append(label);
  });

  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.textContent = '答えを確認';
  const feedback = document.createElement('output');
  feedback.setAttribute('aria-live', 'polite');
  form.append(fieldset, submit, feedback);
  target.replaceChildren(form);
})();
