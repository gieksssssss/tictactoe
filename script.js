let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function makeMove(index) {
    if (!gameActive || board[index] !== "") {
        return;
    }

    board[index] = "X";
    cells[index].textContent = "X";

    if (checkWinner("X")) {
        statusText.textContent = "Kamu Menang!";
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "Permainan Seri!";
        gameActive = false;
        return;
    }

    statusText.textContent = "Komputer sedang berpikir...";

    setTimeout(computerMove, 500);
}

function computerMove() {
    if (!gameActive) return;

    let emptyCells = [];

    board.forEach((cell, index) => {
        if (cell === "") {
            emptyCells.push(index);
        }
    });

    let move = findBestMove("O");

    if (move === -1) {
        move = findBestMove("X");
    }

    if (move === -1) {
        move = emptyCells[
            Math.floor(Math.random() * emptyCells.length)
        ];
    }

    board[move] = "O";
    cells[move].textContent = "O";

    if (checkWinner("O")) {
        statusText.textContent = "Komputer Menang!";
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "Permainan Seri!";
        gameActive = false;
        return;
    }

    statusText.textContent = "Giliran Kamu (X)";
}

function findBestMove(player) {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;

        let positions = [a, b, c];
        let values = positions.map(i => board[i]);

        if (
            values.filter(v => v === player).length === 2 &&
            values.includes("")
        ) {
            return positions[values.indexOf("")];
        }
    }

    return -1;
}

function checkWinner(player) {
    return winningConditions.some(condition => {
        return condition.every(index => board[index] === player);
    });
}

function resetGame() {
    currentPlayer = "X";
    gameActive = true;

    board = ["", "", "", "", "", "", "", "", ""];

    cells.forEach(cell => {
        cell.textContent = "";
    });

    statusText.textContent = "Giliran Kamu (X)";
}