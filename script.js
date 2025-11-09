const cells = document.querySelectorAll('.cell');
const info = document.querySelector('.info');
const restartBtn = document.getElementById('restart');

let board = ['', '', '', '', '', '', '', '', ''];
let isGameActive = true;
const human = 'X';
const ai = 'O';
const winningConditions = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// Click handler
function handleCellClick(e) {
    const index = e.target.getAttribute('data-index');
    if (board[index] !== '' || !isGameActive) return;

    makeMove(index, human);
    if (isGameActive) setTimeout(aiMove, 300); // AI delay
}

// Make move with animation
function makeMove(index, player) {
    board[index] = player;
    const cell = cells[index];
    cell.textContent = player;
    cell.classList.add('animate');
    setTimeout(() => cell.classList.remove('animate'), 300);

    checkWinner(player);
}

// Check for winner
function checkWinner(player) {
    let won = false;
    for (let condition of winningConditions) {
        const [a,b,c] = condition;
        if (board[a] === player && board[b] === player && board[c] === player) {
            won = true;
            highlightWin([a,b,c]);
            if (player === human) info.textContent = "You win!";
            else info.textContent = "AI wins!";
            isGameActive = false;
            break;
        }
    }

    if (!won && !board.includes('') && isGameActive) {
        info.textContent = "It's a tie!";
        isGameActive = false;
    }

    return won;
}

// Highlight winning cells
function highlightWin(indices) {
    indices.forEach(i => cells[i].classList.add('win'));
}

// AI using Minimax
function aiMove() {
    const best = minimax(board, ai);
    makeMove(best.index, ai);
}

// Minimax algorithm
function minimax(newBoard, player) {
    const availSpots = newBoard.map((v,i) => v === '' ? i : null).filter(v=>v!==null);

    if (checkWin(newBoard, human)) return {score: -10};
    if (checkWin(newBoard, ai)) return {score: 10};
    if (availSpots.length === 0) return {score: 0};

    let moves = [];

    for (let i of availSpots) {
        let move = {};
        move.index = i;
        newBoard[i] = player;

        if (player === ai) {
            let result = minimax(newBoard, human);
            move.score = result.score;
        } else {
            let result = minimax(newBoard, ai);
            move.score = result.score;
        }

        newBoard[i] = '';
        moves.push(move);
    }

    let bestMove;
    if (player === ai) {
        let bestScore = -Infinity;
        for (let m of moves) if (m.score > bestScore) { bestScore = m.score; bestMove = m; }
    } else {
        let bestScore = Infinity;
        for (let m of moves) if (m.score < bestScore) { bestScore = m.score; bestMove = m; }
    }
    return bestMove;
}

// Check win for minimax
function checkWin(bd, player) {
    return winningConditions.some(cond => cond.every(i => bd[i] === player));
}

// Restart
function restartGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    isGameActive = true;
    info.textContent = "Your turn: X";
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('win');
    });
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
