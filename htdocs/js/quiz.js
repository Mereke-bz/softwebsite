// FR-6: three-question UNT mini-quiz with instant check and step-by-step
// solution. State survives a language switch.
import { quiz } from './data.js';
import { t, pick } from './i18n.js';
import { el, format } from './utils.js';

const state = { index: 0, score: 0, checked: false, selected: null, finished: false };

const $ = (id) => document.getElementById(id);

function render() {
  const form = $('quiz-form');
  const checkBtn = $('quiz-check');
  const nextBtn = $('quiz-next');
  const feedback = $('quiz-feedback');

  if (state.finished) {
    $('quiz-progress').textContent = '';
    $('quiz-question').textContent = '';
    $('quiz-options').replaceChildren();
    // the score goes into the aria-live region so screen readers announce it (review R2)
    feedback.replaceChildren(
      el('p', { class: 'text-lg font-semibold', text: format(t('quiz.result'), { score: state.score, total: quiz.length }) }),
    );
    checkBtn.hidden = true;
    nextBtn.hidden = false;
    nextBtn.textContent = t('quiz.restart');
    return;
  }

  const q = quiz[state.index];
  $('quiz-progress').textContent = format(t('quiz.progress'), { n: state.index + 1, total: quiz.length });
  $('quiz-question').textContent = pick(q.question);

  $('quiz-options').replaceChildren(
    ...q.options.map((option, i) => {
      let tone = 'border-line';
      if (state.checked && i === q.answer) tone = 'border-ok bg-ok/10';
      else if (state.checked && i === state.selected) tone = 'border-danger bg-danger/10';
      const input = el('input', {
        type: 'radio',
        name: 'quiz-answer',
        value: String(i),
        class: 'size-4 accent-[var(--accent)]',
        checked: state.selected === i,
        disabled: state.checked,
      });
      input.addEventListener('change', () => {
        state.selected = i;
      });
      return el('label', { class: `flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-4 py-2 font-mono ${tone}` }, [input, option]);
    }),
  );

  feedback.replaceChildren();
  if (state.checked) {
    const ok = state.selected === q.answer;
    feedback.append(
      el('p', {
        class: `font-semibold ${ok ? 'text-ok' : 'text-danger'}`,
        text: ok ? t('quiz.correct') : format(t('quiz.incorrect'), { answer: q.options[q.answer] }),
      }),
      el('p', { class: 'mt-3 text-sm font-semibold', text: t('quiz.solution') }),
      el('ol', { class: 'mt-1 list-decimal space-y-1 pl-5 font-mono text-sm' }, q.steps.map((s) => el('li', { text: pick(s) }))),
    );
  }

  checkBtn.hidden = state.checked;
  nextBtn.hidden = !state.checked;
  nextBtn.textContent = state.index === quiz.length - 1 ? t('quiz.finish') : t('quiz.next');
  form.dataset.index = String(state.index);
}

function onCheck(event) {
  event.preventDefault();
  if (state.checked || state.finished) return;
  if (state.selected === null) {
    $('quiz-feedback').replaceChildren(el('p', { class: 'text-danger', text: t('quiz.chooseFirst') }));
    return;
  }
  state.checked = true;
  if (state.selected === quiz[state.index].answer) state.score += 1;
  render();
  $('quiz-next').focus();
}

function onNext() {
  if (state.finished) {
    Object.assign(state, { index: 0, score: 0, checked: false, selected: null, finished: false });
  } else if (state.index === quiz.length - 1) {
    state.finished = true;
  } else {
    Object.assign(state, { index: state.index + 1, checked: false, selected: null });
  }
  render();
  // move focus to the new question for keyboard and screen-reader users
  const first = document.querySelector('#quiz-options input');
  (first || $('quiz-next')).focus();
}

export function initQuiz() {
  $('quiz-form').addEventListener('submit', onCheck);
  $('quiz-next').addEventListener('click', onNext);
  render();
  document.addEventListener('langchange', render);
}
