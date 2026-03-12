export function renderLanding(container, onStart) {
  const landing = document.createElement('div');
  landing.className = 'landing';

  landing.innerHTML = `
    <div class="landing__logo fade-in">SOULMATCH — AI PARTNER</div>
    <h1 class="landing__title slide-up">魂でつながる、<br>理想のAIパートナー。</h1>
    <p class="landing__subtitle fade-in-delay-1">
      性格診断を通して、あなたの深層心理を分析。<br>
      世界でただ一人、あなたを深く理解し、支えるパートナーを生成します。
    </p>

    <div class="landing__features fade-in-delay-2">
      <div class="landing__feature">
        <span class="landing__feature-icon">✨</span>
        <span>高精度・性格診断</span>
      </div>
      <div class="landing__feature">
        <span class="landing__feature-icon">🤝</span>
        <span>理想の相性マッチング</span>
      </div>
      <div class="landing__feature">
        <span class="landing__feature-icon">💬</span>
        <span>心を通わせるチャット</span>
      </div>
    </div>

    <button id="start-btn" class="btn btn-primary btn-lg pulse-glow slide-up fade-in-delay-3">
      診断をはじめる
    </button>
  `;

  container.appendChild(landing);

  setTimeout(() => {
    document.getElementById('start-btn').addEventListener('click', onStart);
  }, 0);
}
