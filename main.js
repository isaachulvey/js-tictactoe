import { TicTacToe } from './logic.js';

const game = new TicTacToe();

// Sets up event listeners for each cell
const cells = document.querySelectorAll('.cell');
Array.from(cells).forEach(element => {
    element.addEventListener('click', move);
    element.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            move(event);
        }
    });
});

const msg = document.querySelector('#msg');
const aiToggle = document.querySelector('#aiToggle');
const themeToggle = document.querySelector('#themeToggle');

aiToggle.addEventListener('click', toggleAi);
themeToggle.addEventListener('click', toggleTheme);

// Initialize theme from localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeToggle.innerHTML = "Light Mode";
}

updateMessage();

function updateMessage() {
    if (game.isAiMode) {
        msg.innerHTML = `${game.turn} goes first! You are ${game.humanPlayer}.`;
    } else {
        msg.innerHTML = `${game.turn} goes first!`;
    }
}

function toggleAi() {
    if (game.moves > 0) return; // Prevent toggling during game

    game.setAiMode(!game.isAiMode);
    aiToggle.innerHTML = game.isAiMode ? "Play against Human" : "Play against AI";
    updateMessage();

    // If AI goes first
    if (game.isAiMode && game.turn !== game.humanPlayer) {
        triggerAiMove();
    }
}

function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark ? "Light Mode" : "Dark Mode";
}

// Gets the ID of the cell that is clicked on
function move(event) {
    if (game.isAiMode && game.turn !== game.humanPlayer) return; // Prevent clicking during AI turn

    const target = event.target;
    const selection = target.id;

    executeMove(selection, target);
}

function executeMove(selection, target) {
    const result = game.makeMove(selection);

    if (!result.success) {
        console.log(result.message);
        return;
    }

    // Lock AI toggle once game starts
    if (game.moves === 1) {
        aiToggle.disabled = true;
        aiToggle.style.opacity = 0.5;
        aiToggle.style.cursor = 'not-allowed';
    }

    console.log(`Valid move. ${result.selection}, ${result.turn}`);
    target.innerHTML = result.turn;
    target.setAttribute('aria-label', `Cell ${result.selection}, ${result.turn}`);

    if (result.winner) {
        msg.classList.add('winner');
        msg.innerHTML = `${result.winner} wins!`;
        speak(`${result.winner} wins!`);
        if (result.winningLine) {
            result.winningLine.forEach(id => {
                document.getElementById(id).classList.add('win-highlight');
            });
        }
    } else if (result.stalemate) {
        msg.classList.add('stalemate');
        msg.innerHTML = 'Stalemate!';
        speak('Stalemate!');
    } else {
        // If it's AI mode and now it's AI's turn
        if (game.isAiMode && game.turn !== game.humanPlayer) {
            triggerAiMove();
        }
    }
}

function triggerAiMove() {
    setTimeout(() => {
        const available = game.getAvailableMoves();
        if (available.length > 0) {
            const randomIndex = Math.floor(Math.random() * available.length);
            const selection = available[randomIndex];
            const target = document.getElementById(selection);
            executeMove(selection, target);
        }
    }, 500);
}

function speak(announceWinner) {
    const utterance = new SpeechSynthesisUtterance(announceWinner);
    window.speechSynthesis.speak(utterance);
}

window.reset = function() {
    // Reset the game logic
    game.board = new Map([
        ['1', 'a'], ['2', 'b'], ['3', 'c'],
        ['4', 'd'], ['5', 'e'], ['6', 'f'],
        ['7', 'g'], ['8', 'h'], ['9', 'i'],
    ]);
    game.turn = game.getRandomTurn();
    game.winner = false;
    game.moves = 0;
    game.isGameOver = false;

    // Reset the UI
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.innerHTML = '';
        cell.setAttribute('aria-label', `Cell ${cell.id}, empty`);
        cell.classList.remove('win-highlight');
    });

    msg.classList.remove('winner', 'stalemate');
    aiToggle.disabled = false;
    aiToggle.style.opacity = 1;
    aiToggle.style.cursor = 'pointer';

    updateMessage();

    // If AI goes first in AI mode
    if (game.isAiMode && game.turn !== game.humanPlayer) {
        triggerAiMove();
    }
};
