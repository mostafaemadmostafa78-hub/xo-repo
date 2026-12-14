const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const cells = Array.from(document.querySelectorAll(".cell"));
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");
const resetScoresBtn = document.getElementById("reset-scores-btn");
const scoreXEl = document.getElementById("score-x");
const scoreOEl = document.getElementById("score-o");
const scoreDrawEl = document.getElementById("score-draw");

let boardState = Array(9).fill(null);
let currentPlayer = "X";
let isGameOver = false;

const scores = {
  X: 0,
  O: 0,
  draw: 0,
};

function updateScoreboard() {
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreDrawEl.textContent = scores.draw;
}

function setStatus(message, stateClass = "") {
  statusEl.textContent = message;
  statusEl.className = "status";
  if (stateClass) {
    statusEl.classList.add(stateClass);
  }
}

function checkWinner() {
  for (const combo of WINNING_COMBINATIONS) {
    const [a, b, c] = combo;
    if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
      return { winner: boardState[a], combo };
    }
  }

  if (boardState.every((cell) => cell !== null)) {
    return { winner: "draw", combo: [] };
  }

  return null;
}

function highlightWinningCells(combo) {
  combo.forEach((index) => {
    cells[index].classList.add("winning");
  });
}

function disableBoard() {
  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (isGameOver || boardState[index] !== null) {
    return;
  }

  boardState[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;

  const result = checkWinner();

  if (result) {
    isGameOver = true;
    disableBoard();

    if (result.winner === "draw") {
      scores.draw += 1;
      updateScoreboard();
      setStatus("It's a draw!", "draw");
    } else {
      scores[result.winner] += 1;
      updateScoreboard();
      highlightWinningCells(result.combo);
      setStatus(`Player ${result.winner} wins!`, "win");
    }
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  setStatus(`Player ${currentPlayer}'s turn`);
}

function restartRound() {
  boardState = Array(9).fill(null);
  currentPlayer = "X";
  isGameOver = false;

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("x", "o", "winning");
  });

  setStatus("Player X's turn");
}

function resetScores() {
  scores.X = 0;
  scores.O = 0;
  scores.draw = 0;
  updateScoreboard();
  restartRound();
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

restartBtn.addEventListener("click", restartRound);
resetScoresBtn.addEventListener("click", resetScores);
updateScoreboard();