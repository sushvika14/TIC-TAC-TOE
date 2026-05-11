const cells = Array.from(document.querySelectorAll(".cell"));
const statusText = document.querySelector("#status");
const newRoundButton = document.querySelector("#new-round");
const resetScoreButton = document.querySelector("#reset-score");
const scoreX = document.querySelector("#score-x");
const scoreO = document.querySelector("#score-o");
const scoreDraw = document.querySelector("#score-draw");
const playerCards = Array.from(document.querySelectorAll("[data-player-card]"));

const wins = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;
let scores = {
  X: 0,
  O: 0,
  draw: 0,
};

function setStatus(message) {
  statusText.textContent = message;
}

function updateActivePlayer() {
  playerCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.playerCard === currentPlayer && !gameOver);
  });
}

function updateScores() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraw.textContent = scores.draw;
}

function findWinner() {
  return wins.find(([a, b, c]) => {
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function finishRound(winningLine) {
  gameOver = true;

  if (winningLine) {
    scores[currentPlayer] += 1;
    winningLine.forEach((index) => cells[index].classList.add("win"));
    setStatus(`Player ${currentPlayer} wins`);
  } else {
    scores.draw += 1;
    setStatus("Round drawn");
  }

  cells.forEach((cell) => {
    cell.disabled = true;
  });

  updateScores();
  updateActivePlayer();
}

function playMove(cell) {
  const index = Number(cell.dataset.index);

  if (board[index] || gameOver) {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;
  cell.setAttribute("aria-label", `${cell.getAttribute("aria-label")}, ${currentPlayer}`);

  const winningLine = findWinner();

  if (winningLine) {
    finishRound(winningLine);
    return;
  }

  if (board.every(Boolean)) {
    finishRound(null);
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  setStatus(`Player ${currentPlayer}'s turn`);
  updateActivePlayer();
}

function resetRound() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  setStatus("Player X starts");

  cells.forEach((cell, index) => {
    const row = Math.floor(index / 3) + 1;
    const column = (index % 3) + 1;

    cell.textContent = "";
    cell.disabled = false;
    cell.className = "cell";
    cell.setAttribute("aria-label", `Row ${row} column ${column}`);
  });

  updateActivePlayer();
}

function resetScores() {
  scores = {
    X: 0,
    O: 0,
    draw: 0,
  };

  updateScores();
  resetRound();
}

cells.forEach((cell) => {
  cell.addEventListener("click", () => playMove(cell));
});

newRoundButton.addEventListener("click", resetRound);
resetScoreButton.addEventListener("click", resetScores);

updateScores();
updateActivePlayer();
