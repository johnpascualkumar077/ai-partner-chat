import { Router } from './utils/router.js';
import { renderLanding } from './pages/landing.js';
import { renderQuiz } from './pages/quiz.js';
import { renderResult } from './pages/result.js';
import { renderChat } from './pages/chat.js';
import { analyzePersonality, getCompatiblePartnerType } from './utils/personality.js';
import { partners } from './data/partners.js';

const router = new Router();
let userResults = null;
let currentPartner = null;

// Particle Background Initialization
function initParticles() {
  const container = document.getElementById('particles-bg');
  const particleCount = 20;

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 8 + 4;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.backgroundColor = Math.random() > 0.5 ? 'var(--accent-1)' : 'var(--accent-pink)';
    p.style.boxShadow = `0 0 ${size * 2}px ${p.style.backgroundColor}`;
    p.style.animationDuration = `${Math.random() * 10 + 10}s`;
    p.style.animationDelay = `-${Math.random() * 20}s`;
    container.appendChild(p);
  }
}

router.on('/', (app) => {
  renderLanding(app, () => router.navigate('/quiz'));
});

router.on('/quiz', (app) => {
  renderQuiz(app, (answers) => {
    userResults = analyzePersonality(answers);
    const targetType = getCompatiblePartnerType(userResults.type);
    currentPartner = partners.find(p => p.type === targetType) || partners[0];
    router.navigate('/result');
  });
});

router.on('/result', (app) => {
  if (!currentPartner) return router.navigate('/');
  renderResult(app, currentPartner, () => router.navigate('/chat'));
});

router.on('/chat', (app) => {
  if (!currentPartner) return router.navigate('/');
  renderChat(app, currentPartner);
});

// App Initiation
window.addEventListener('DOMContentLoaded', () => {
  initParticles();
  router.start();
});
