'use strict';

// --- State ---
let shuffled = [];
let index = 0;
let score = 0;
let timerSeconds = 90;
let timerInterval = null;
const correct = [];
const failed = [];

// --- DOM refs ---
const gameScreen   = document.getElementById('game-screen');
const endScreen    = document.getElementById('end-screen');
const timerEl      = document.getElementById('timer');
const scoreEl      = document.getElementById('score');
const playerNameEl = document.getElementById('player-name');
const finalScoreEl = document.getElementById('final-score');
const btnCorrect   = document.getElementById('btn-correct');
const btnFailed    = document.getElementById('btn-failed');
const btnNext      = document.getElementById('btn-next');
const btnRestart   = document.getElementById('btn-restart');
const startBtn     = document.querySelector('.btn-start');
const topBar       = document.querySelector('.top-bar');
const playerContainer = document.querySelector('.player-container');
const buttonsContainer = document.querySelector('.buttons');
const correctOptionsEl = document.querySelector('.correct-options');
const failedOptionsEl = document.querySelector('.failed-options');
// --- Helpers ---
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function updateTimerDisplay() {
  timerEl.textContent = formatTime(timerSeconds);
  if (timerSeconds <= 15) {
    timerEl.classList.add('warning');
  } else {
    timerEl.classList.remove('warning');
  }
}

function updateScoreDisplay() {
  scoreEl.textContent = `Acertados: ${score}`;
}

function showPlayer() {
  if (index < shuffled.length) {
    playerNameEl.textContent = shuffled[index];
  } else {
    playerNameEl.textContent = '—';
  }
}

// --- Game lifecycle ---
function startGame() {
  shuffled = shuffle(PLAYERS);
  index = 0;
  score = 0;
  timerSeconds = 90;

  updateScoreDisplay();
  updateTimerDisplay();
  showPlayer();

  endScreen.classList.add('hidden');
  topBar.classList.remove('hidden');
  playerContainer.classList.remove('hidden');
  buttonsContainer.classList.remove('hidden');
  gameScreen.classList.remove('hidden');
  gameScreen.classList.remove('center');
  startBtn.classList.add('hidden');

  timerInterval = setInterval(tick, 1000);
}

function tick() {
  timerSeconds--;
  updateTimerDisplay();
  if (timerSeconds <= 0) {
    endGame();
  }
}

function endGame() {
  clearInterval(timerInterval);
  timerInterval = null;

  const label = score === 1 ? 'jugador' : 'jugadores';
  finalScoreEl.textContent = `Acertaste ${score} ${label}`;

  gameScreen.classList.add('hidden');
  endScreen.classList.remove('hidden');

  showCorrectOptions();
  showFailedOptions();

}

function showCorrectOptions() {
  correctOptionsEl.innerHTML = '';
  correct.forEach(name => {
    const li = document.createElement('li');
    li.textContent = name;
    correctOptionsEl.appendChild(li);
  });
}

function showFailedOptions() {
  failedOptionsEl.innerHTML = '';
  failed.forEach(name => {
    const li = document.createElement('li');
    li.textContent = name;
    failedOptionsEl.appendChild(li);
  });
}

function nextPlayer() {
  index++;
  showPlayer();
}

// --- Button events ---
btnCorrect.addEventListener('click', () => {
  score++;
  updateScoreDisplay();
  correct.push(playerNameEl.textContent);
  nextPlayer();
});

btnFailed.addEventListener('click', () => {
  failed.push(playerNameEl.textContent);
  nextPlayer();
});

btnNext.addEventListener('click', () => {
  failed.push(playerNameEl.textContent);
  nextPlayer();
});

btnRestart.addEventListener('click', () => {
  startGame();
});

// --- Init ---
startBtn.addEventListener('click', () => {
  startGame();
});
