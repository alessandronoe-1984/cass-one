'use strict';

const greetings = [
  { emoji: '🎉', msg: (n) => `Ciao, ${n}!`, sub: 'Benvenuto sul nostro sito!' },
  { emoji: '🌟', msg: (n) => `Ehi, ${n}!`,  sub: 'Siamo felici di vederti qui.' },
  { emoji: '🚀', msg: (n) => `Salve, ${n}!`, sub: 'Pronto per iniziare?' },
  { emoji: '😊', msg: (n) => `Bentornato, ${n}!`, sub: 'Che bello rivederti!' },
  { emoji: '🎈', msg: (n) => `Hey ${n}, benvenuto!`, sub: 'Oggi e\' una giornata fantastica.' },
];

const COLORS = ['#6c63ff', '#ff6584', '#43c6ac', '#f7971e', '#4facfe'];

const landingEl      = document.getElementById('landing');
const greetingEl     = document.getElementById('greeting');
const nameInput      = document.getElementById('nameInput');
const greetBtn       = document.getElementById('greetBtn');
const resetBtn       = document.getElementById('resetBtn');
const greetingText   = document.getElementById('greetingText');
const greetingSub    = document.getElementById('greetingSubtitle');
const greetingAvatar = document.getElementById('greetingAvatar');
const confettiEl     = document.getElementById('confetti');

function getHourGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Buongiorno';
  if (h < 18) return 'Buon pomeriggio';
  return 'Buonasera';
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function launchConfetti() {
  confettiEl.innerHTML = '';
  for (let i = 0; i < 30; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot';
    dot.style.left     = Math.random() * 100 + '%';
    dot.style.top      = '-20px';
    dot.style.background = pickRandom(COLORS);
    dot.style.animationDuration = (1.2 + Math.random() * 1.5) + 's';
    dot.style.animationDelay   = (Math.random() * 0.6) + 's';
    dot.style.width  = (6 + Math.random() * 8) + 'px';
    dot.style.height = dot.style.width;
    confettiEl.appendChild(dot);
  }
}

function showGreeting(name) {
  const g = pickRandom(greetings);
  const timeGreet = getHourGreeting();

  greetingAvatar.textContent = g.emoji;
  greetingText.textContent   = `${timeGreet}, ${name}!`;
  greetingSub.textContent    = g.sub;

  landingEl.classList.add('hidden');
  greetingEl.classList.remove('hidden');

  launchConfetti();
}

function showLanding() {
  greetingEl.classList.add('hidden');
  landingEl.classList.remove('hidden');
  nameInput.value = '';
  nameInput.focus();
}

function handleGreet() {
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.focus();
    nameInput.style.borderColor = '#ff6584';
    setTimeout(() => { nameInput.style.borderColor = ''; }, 800);
    return;
  }
  showGreeting(name);
}

greetBtn.addEventListener('click', handleGreet);
nameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleGreet();
});
resetBtn.addEventListener('click', showLanding);

// Auto-focus on load
window.addEventListener('load', () => nameInput.focus());
