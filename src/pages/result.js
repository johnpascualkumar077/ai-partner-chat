export function renderResult(container, partner, onChat) {
  const result = document.createElement('div');
  result.className = 'result';

  result.innerHTML = `
    <div class="result__reveal fade-in">
      <div class="result__avatar-container scale-in">
        <div class="result__avatar-ring"></div>
        <div class="result__avatar">${partner.avatar}</div>
      </div>
      <div class="quiz__count">診断結果</div>
      <h1 class="result__name slide-up">${partner.name}</h1>
      <div class="result__type fade-in-delay-1">${partner.trait}</div>
    </div>

    <div class="result__desc fade-in-delay-2">
      ${partner.description}
    </div>

    <div class="result__traits fade-in-delay-2">
      ${partner.traits.map(t => `<span class="result__trait">${t}</span>`).join('')}
    </div>

    <div class="result__compatibility fade-in-delay-3" style="--compat-width: ${partner.compatibility}%">
      <div class="result__compat-label">相性指数</div>
      <div class="result__compat-value">${partner.compatibility}%</div>
      <div class="result__compat-bar">
        <div class="result__compat-fill"></div>
      </div>
    </div>

    <button id="chat-btn" class="btn btn-primary btn-lg pulse-glow slide-up fade-in-delay-4">
      このパートナーと話してみる
    </button>
  `;

  container.appendChild(result);

  setTimeout(() => {
    document.getElementById('chat-btn').addEventListener('click', onChat);
  }, 0);
}
