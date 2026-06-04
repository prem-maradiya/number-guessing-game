// Number Guessing Game - browser version

const difficultyScreen = document.getElementById("difficulty-screen");
const gameScreen = document.getElementById("game-screen");
const rangeInfo = document.getElementById("range-info");
const guessInput = document.getElementById("guess-input");
const guessBtn = document.getElementById("guess-btn");
const message = document.getElementById("message");
const attemptsLeftEl = document.getElementById("attempts-left");
const history = document.getElementById("history");
const restartBtn = document.getElementById("restart-btn");

// Game state
let secret = 0;
let high = 0;
let attemptsLeft = 0;
let gameOver = false;

function startGame(maxNumber, maxAttempts) {
  high = maxNumber;
  attemptsLeft = maxAttempts;
  secret = Math.floor(Math.random() * maxNumber) + 1;
  gameOver = false;

  difficultyScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  rangeInfo.textContent = `I'm thinking of a number between 1 and ${high}.`;
  guessInput.value = "";
  guessInput.min = 1;
  guessInput.max = high;
  message.textContent = "";
  message.className = "message";
  history.innerHTML = "";
  updateAttempts();
  guessInput.focus();
}

function updateAttempts() {
  attemptsLeftEl.textContent =
    `Attempts left: ${attemptsLeft}`;
}

function addToHistory(value) {
  const li = document.createElement("li");
  li.textContent = value;
  history.appendChild(li);
}

function setMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type}`;
}

function handleGuess() {
  if (gameOver) return;

  const raw = guessInput.value.trim();
  if (raw === "") {
    setMessage("Please enter a number.", "");
    return;
  }

  const guess = Number(raw);
  if (!Number.isInteger(guess) || guess < 1 || guess > high) {
    setMessage(`Enter a whole number between 1 and ${high}.`, "");
    return;
  }

  attemptsLeft--;
  addToHistory(guess);

  if (guess === secret) {
    setMessage(`Correct! The number was ${secret}.`, "win");
    endGame();
    return;
  }

  if (attemptsLeft === 0) {
    setMessage(`Out of attempts! The number was ${secret}.`, "lose");
    endGame();
    return;
  }

  setMessage(guess < secret ? "Higher!" : "Lower!",
             guess < secret ? "higher" : "lower");
  updateAttempts();
  guessInput.value = "";
  guessInput.focus();
}

function endGame() {
  gameOver = true;
  attemptsLeftEl.textContent = "";
  guessInput.disabled = true;
  guessBtn.disabled = true;
}

function resetToMenu() {
  guessInput.disabled = false;
  guessBtn.disabled = false;
  gameScreen.classList.add("hidden");
  difficultyScreen.classList.remove("hidden");
}

// Event listeners
document.querySelectorAll(".difficulty").forEach((btn) => {
  btn.addEventListener("click", () => {
    startGame(Number(btn.dataset.high), Number(btn.dataset.attempts));
  });
});

guessBtn.addEventListener("click", handleGuess);

guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleGuess();
});

restartBtn.addEventListener("click", resetToMenu);
