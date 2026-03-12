import { questions } from '../data/questions.js';

export function renderQuiz(container, onComplete) {
  let currentStep = 0;
  const answers = [];

  const quiz = document.createElement('div');
  quiz.className = 'quiz';

  const renderCurrentQuestion = () => {
    const q = questions[currentStep];
    const progress = ((currentStep + 1) / questions.length) * 100;

    quiz.innerHTML = `
      <div class="quiz__header fade-in">
        <div class="quiz__count">QUESTION ${currentStep + 1} OF ${questions.length}</div>
        <div class="quiz__progress-bar">
          <div class="quiz__progress-fill" style="width: ${progress}%"></div>
        </div>
      </div>
      <div class="quiz__question slide-up">${q.text}</div>
      <div class="quiz__options">
        ${q.options.map((option, i) => `
          <button class="quiz__option fade-in-delay-${i+1}" data-index="${i}">
            ${option}
          </button>
        `).join('')}
      </div>
    `;

    quiz.querySelectorAll('.quiz__option').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(e.target.closest('.quiz__option').dataset.index);
        answers.push(index);

        if (currentStep < questions.length - 1) {
          currentStep++;
          // Animate transition
          quiz.classList.add('page-exit');
          setTimeout(() => {
            quiz.classList.remove('page-exit');
            renderCurrentQuestion();
            quiz.classList.add('page-enter');
            setTimeout(() => quiz.classList.remove('page-enter'), 600);
          }, 300);
        } else {
          onComplete(answers);
        }
      });
    });
  };

  renderCurrentQuestion();
  container.appendChild(quiz);
}
