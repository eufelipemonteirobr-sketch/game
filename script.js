const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let currentPlayer = "X";
let gameActive = true;

let board = [
  "", "", "",
  "", "", "",
  "", "", ""
];

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  [0, 4, 8],
  [2, 4, 6]
];

function handleCellClick(event) {

  const cell = event.target;
  const index = cell.dataset.index;

  if (board[index] !== "" || !gameActive) {
    return;
  }

  board[index] = currentPlayer;

  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());

  checkWinner();
}

function checkWinner() {

  let winnerFound = false;

  for (let combination of winningCombinations) {

    const [a, b, c] = combination;

    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {

      winnerFound = true;

      statusText.textContent = `Jogador ${currentPlayer} venceu!`;

      gameActive = false;

      highlightWinner(combination);

      return;
    }
  }

  if (!board.includes("")) {
    statusText.textContent = "Empate!";
    gameActive = false;
    return;
  }

  if (!winnerFound) {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Vez do jogador ${currentPlayer}`;
  }
}

function highlightWinner(combination) {

  combination.forEach(index => {
    cells[index].style.background =
      "linear-gradient(135deg, #22c55e, #16a34a)";

    cells[index].style.color = "#fff";

    cells[index].style.boxShadow =
      "0 0 20px rgba(34, 197, 94, 0.7)";
  });
}

function restartGame() {

  currentPlayer = "X";
  gameActive = true;

  board = [
    "", "", "",
    "", "", "",
    "", "", ""
  ];

  statusText.textContent = "Vez do jogador X";

  cells.forEach(cell => {

    cell.textContent = "";

    cell.classList.remove("x");
    cell.classList.remove("o");

    cell.style.background = "";
    cell.style.color = "";
    cell.style.boxShadow = "";
  });
}

cells.forEach(cell => {
  cell.addEventListener("click", handleCellClick);
});

restartBtn.addEventListener("click", restartGame);