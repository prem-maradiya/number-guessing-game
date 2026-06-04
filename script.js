// Guessr - number guessing game (browser version)

// ---------- Element references ----------
const difficultyScreen = document.getElementById("difficulty-screen");
const gameScreen = document.getElementById("game-screen");
const rangeInfo = document.getElementById("range-info");
const guessInput = document.getElementById("guess-input");
const guessBtn = document.getElementById("guess-btn");
const message = document.getElementById("message");
const attemptsLeftEl = document.getElementById("attempts-left");
const meterFill = document.getElementById("meter-fill");
const history = document.getElementById("history");
const restartBtn = document.getElementById("restart-btn");

const statBest = document.getElementById("stat-best");
const statStreak = document.getElementById("stat-streak");

// ---------- Persistent stats (localStorage) ----------
const STORE_KEY = "guessr-stats";

function loadStats() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // ignore corrupted/unavailable storage
  }
  return { games: 0, best: null, streak: 0 };
}

function saveStats() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(stats));
  } catch (e) {
    // storage may be unavailable (private mode); fail silently
  }
}

function renderStats() {
  statBest.textContent = stats.best === null ? "—" : stats.best;
  statStreak.textContent = stats.streak;
}

let stats = loadStats();

// ---------- Game state ----------
let secret = 0;
let high = 0;
let maxAttempts = 0;
let attemptsUsed = 0;
let gameOver = false;

function startGame(maxNumber, attempts) {
  high = maxNumber;
  maxAttempts = attempts;
  attemptsUsed = 0;
  secret = Math.floor(Math.random() * maxNumber) + 1;
  gameOver = false;

  difficultyScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  rangeInfo.textContent = `I'm thinking of a number between 1 and ${high}.`;
  guessInput.value = "";
  guessInput.disabled = false;
  guessBtn.disabled = false;
  message.textContent = "";
  message.className = "message";
  history.innerHTML = "";
  updateMeter();
  guessInput.focus();
}

function updateMeter() {
  const remaining = maxAttempts - attemptsUsed;
  const pct = (remaining / maxAttempts) * 100;
  meterFill.style.width = `${pct}%`;
  // shift the bar toward red as attempts run low
  if (pct <= 30) {
    meterFill.style.background = "linear-gradient(90deg, #fb7185, #f59e0b)";
  } else {
    meterFill.style.background = "linear-gradient(90deg, #3b82f6, #38bdf8)";
  }
  attemptsLeftEl.textContent =
    `${remaining} attempt${remaining === 1 ? "" : "s"} left`;
}

function addToHistory(value, type) {
  const li = document.createElement("li");
  li.textContent = value;
  if (type) li.classList.add(type);
  history.appendChild(li);
}

function setMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type} pop`;
  // restart the pop animation
  void message.offsetWidth;
  message.classList.add("pop");
}

function handleGuess() {
  if (gameOver) return;

  const raw = guessInput.value.trim();
  if (raw === "") {
    setMessage("Type a number first.", "");
    return;
  }

  const guess = Number(raw);
  if (!Number.isInteger(guess) || guess < 1 || guess > high) {
    setMessage(`Enter a whole number from 1 to ${high}.`, "");
    return;
  }

  attemptsUsed++;

  if (guess === secret) {
    addToHistory(guess, "win");
    setMessage(`Nailed it in ${attemptsUsed}! The number was ${secret}.`, "win");
    recordWin(attemptsUsed);
    endGame();
    return;
  }

  const tooLow = guess < secret;
  addToHistory(guess, tooLow ? "low" : "high");

  if (attemptsUsed >= maxAttempts) {
    setMessage(`Out of attempts. The number was ${secret}.`, "lose");
    recordLoss();
    endGame();
    return;
  }

  setMessage(tooLow ? "Higher!" : "Lower!", tooLow ? "higher" : "lower");
  updateMeter();
  guessInput.value = "";
  guessInput.focus();
}

function recordWin(triesUsed) {
  stats.games++;
  stats.streak++;
  if (stats.best === null || triesUsed < stats.best) stats.best = triesUsed;
  saveStats();
  renderStats();
}

function recordLoss() {
  stats.games++;
  stats.streak = 0;
  saveStats();
  renderStats();
}

function endGame() {
  gameOver = true;
  guessInput.disabled = true;
  guessBtn.disabled = true;
  meterFill.style.width = "0%";
}

function resetToMenu() {
  gameScreen.classList.add("hidden");
  difficultyScreen.classList.remove("hidden");
}

// ---------- Events ----------
document.querySelectorAll(".diff-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    startGame(Number(btn.dataset.high), Number(btn.dataset.attempts));
  });
});

guessBtn.addEventListener("click", handleGuess);
guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleGuess();
});
restartBtn.addEventListener("click", resetToMenu);

// Initial render
renderStats();
