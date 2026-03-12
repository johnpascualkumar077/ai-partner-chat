import { ChatEngine } from '../utils/chatEngine.js';

export function renderChat(container, partner) {
  const engine = new ChatEngine(partner);
  const chat = document.createElement('div');
  chat.className = 'chat fade-in';

  chat.innerHTML = `
    <header class="chat__header">
      <div class="chat__avatar">${partner.avatar}</div>
      <div class="chat__partner-info">
        <div class="chat__partner-name">${partner.name}</div>
        <div class="chat__partner-status">Online</div>
      </div>
      <button id="chat-back" class="chat__back-btn">×</button>
    </header>

    <div id="chat-messages" class="chat__messages">
      <!-- Messages will appear here -->
    </div>

    <div class="chat__input-area">
      <form id="chat-form" class="chat__input-wrapper">
        <textarea id="chat-textarea" class="chat__input" placeholder="メッセージを入力..." rows="1"></textarea>
        <button type="submit" id="chat-send" class="chat__send-btn" disabled>→</button>
      </form>
    </div>
  `;

  container.appendChild(chat);

  const messageList = chat.querySelector('#chat-messages');
  const form = chat.querySelector('#chat-form');
  const input = chat.querySelector('#chat-textarea');
  const sendBtn = chat.querySelector('#chat-send');

  const addMessage = (text, role) => {
    const msg = document.createElement('div');
    msg.className = `message message--${role}`;
    msg.innerHTML = `
      <div class="message__avatar">${role === 'user' ? '👤' : partner.avatar}</div>
      <div class="message__bubble">
        ${text}
        <div class="message__time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
      </div>
    `;
    messageList.appendChild(msg);
    messageList.scrollTop = messageList.scrollHeight;
  };

  const showTyping = () => {
    const indicator = document.createElement('div');
    indicator.id = 'typing';
    indicator.className = 'typing-indicator';
    indicator.innerHTML = `
      <div class="typing-indicator__avatar">${partner.avatar}</div>
      <div class="typing-indicator__bubble">
        <div class="typing-indicator__dot"></div>
        <div class="typing-indicator__dot"></div>
        <div class="typing-indicator__dot"></div>
      </div>
    `;
    messageList.appendChild(indicator);
    messageList.scrollTop = messageList.scrollHeight;
    return indicator;
  };

  // Initial greeting
  setTimeout(() => addMessage(engine.getGreeting(), 'partner'), 500);

  input.addEventListener('input', () => {
    sendBtn.disabled = !input.value.trim();
    input.style.height = 'auto';
    input.style.height = input.scrollHeight + 'px';
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      form.dispatchEvent(new Event('submit'));
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    input.value = '';
    input.style.height = 'auto';
    sendBtn.disabled = true;

    addMessage(text, 'user');

    const typing = showTyping();
    const response = await engine.generateResponse(text);
    typing.remove();

    addMessage(response, 'partner');
  });

  chat.querySelector('#chat-back').addEventListener('click', () => {
    window.location.hash = '/';
  });
}
