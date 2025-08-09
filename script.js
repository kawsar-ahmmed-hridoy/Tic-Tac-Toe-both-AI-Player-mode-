class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.vsAI = true;
        this.difficulty = 'hard';
        this.scores = { X: 0, O: 0, draws: 0 };
        
        this.winningConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        this.initializeGame();
    }

    initializeGame() {
        this.cells = document.querySelectorAll('.cell');
        this.statusElement = document.getElementById('game-status');
        this.currentPlayerElement = document.getElementById('current-player');
        this.resetButton = document.getElementById('reset-game');
        this.resetScoresButton = document.getElementById('reset-scores');
        this.toggleModeButton = document.getElementById('toggle-mode');
        this.difficultySelect = document.getElementById('difficulty');

        this.cells.forEach(cell => {
            cell.addEventListener('click', this.handleCellClick.bind(this));
        });

        this.resetButton.addEventListener('click', this.resetGame.bind(this));
        this.resetScoresButton.addEventListener('click', this.resetScores.bind(this));
        this.toggleModeButton.addEventListener('click', this.toggleMode.bind(this));
        this.difficultySelect.addEventListener('change', (e) => {
            this.difficulty = e.target.value;
        });

        this.updateDisplay();
        this.loadScores();
    }

    handleCellClick(e) {
        const index = parseInt(e.target.dataset.index);

        if (this.board[index] !== '' || !this.gameActive) return;

        this.makeMove(index, this.currentPlayer);

        if (this.gameActive && this.vsAI && this.currentPlayer === 'O') {
            setTimeout(() => this.makeAIMove(), 500);
        }
    }

    makeMove(index, player) {
        this.board[index] = player;
        this.cells[index].textContent = player;
        this.cells[index].classList.add(player.toLowerCase());

        if (this.checkWin(player)) {
            this.endGame(`Player ${player} Wins!`);
            this.highlightWinningCells();
            this.scores[player]++;
            this.saveScores();
        } else if (this.board.every(cell => cell !== '')) {
            this.endGame("It's a Draw!");
            this.scores.draws++;
            this.saveScores();
        } else {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.updateDisplay();
        }
    }

    makeAIMove() {
        if (!this.gameActive) return;

        let move;
        switch (this.difficulty) {
            case 'easy':
                move = this.getRandomMove();
                break;
            case 'medium':
                move = Math.random() < 0.7 ? this.getBestMove() : this.getRandomMove();
                break;
            case 'hard':
                move = this.getBestMove();
                break;
        }

        if (move !== -1) {
            this.makeMove(move, 'O');
        }
    }

    getRandomMove() {
        const availableMoves = this.board
            .map((cell, index) => cell === '' ? index : null)
            .filter(val => val !== null);
        
        return availableMoves.length > 0 
            ? availableMoves[Math.floor(Math.random() * availableMoves.length)]
            : -1;
    }

    getBestMove() {
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = 'O';
                if (this.checkWin('O')) {
                    this.board[i] = '';
                    return i;
                }
                this.board[i] = '';
            }
        }

        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = 'X';
                if (this.checkWin('X')) {
                    this.board[i] = '';
                    return i;
                }
                this.board[i] = '';
            }
        }

        if (this.board[4] === '') return 4;

        const corners = [0, 2, 6, 8];
        const availableCorners = corners.filter(i => this.board[i] === '');
        if (availableCorners.length > 0) {
            return availableCorners[Math.floor(Math.random() * availableCorners.length)];
        }

        return this.getRandomMove();
    }

    checkWin(player) {
        return this.winningConditions.some(condition => {
            return condition.every(index => this.board[index] === player);
        });
    }

    highlightWinningCells() {
        this.winningConditions.forEach(condition => {
            if (condition.every(index => this.board[index] === this.board[condition[0]] && this.board[condition[0]] !== '')) {
                condition.forEach(index => {
                    this.cells[index].classList.add('winning');
                });
            }
        });
    }

    endGame(message) {
        this.gameActive = false;
        this.statusElement.textContent = message;
        this.statusElement.className = 'game-status ' + (message.includes('Draw') ? 'status-draw' : 'status-win');
        this.currentPlayerElement.textContent = 'Game Over';
        this.updateScoreDisplay();
    }

    resetGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.className = 'cell';
        });

        this.statusElement.textContent = '';
        this.statusElement.className = 'game-status';
        this.updateDisplay();
    }

    resetScores() {
        this.scores = { X: 0, O: 0, draws: 0 };
        this.updateScoreDisplay();
        this.saveScores();
    }

    toggleMode() {
        this.vsAI = !this.vsAI;
        this.toggleModeButton.textContent = this.vsAI ? 'VS AI' : 'VS Player';
        this.resetGame();
    }

    updateDisplay() {
        const playerName = this.vsAI && this.currentPlayer === 'O' ? 'AI' : `Player ${this.currentPlayer}`;
        this.currentPlayerElement.textContent = `${playerName}'s Turn`;
    }

    updateScoreDisplay() {
        document.getElementById('score-x').textContent = this.scores.X;
        document.getElementById('score-o').textContent = this.scores.O;
        document.getElementById('score-draws').textContent = this.scores.draws;
    }

    saveScores() {
        this.updateScoreDisplay();
    }

    loadScores() {
        this.updateScoreDisplay();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});