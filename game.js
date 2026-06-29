(function () {
    const WINNING_LINES = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    let board = Array(9).fill(null);
    let currentTurn = 'X';
    let gameOver = false;
    let scores = { X: 0, O: 0 };

    const boardEl    = document.getElementById('board');
    const statusEl   = document.getElementById('status');
    const scoreXEl   = document.getElementById('score-x');
    const scoreOEl   = document.getElementById('score-o');
    const badgeXEl   = document.getElementById('badge-x');
    const badgeOEl   = document.getElementById('badge-o');
    const resetBtn   = document.getElementById('reset-btn');

    function pluralWins(n) {
      return 'Score: ' + n + (n === 1 ? ' win' : ' wins');
    }

    function checkWinner(b, player) {
      return WINNING_LINES.find(line => line.every(i => b[i] === player)) || null;
    }

    function buildBoard() {
      boardEl.innerHTML = '';
      for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.className = 'cell empty';
        cell.dataset.index = i;
        cell.addEventListener('click', onCellClick);
        boardEl.appendChild(cell);
      }
    }

    function renderCells(winLine) {
      boardEl.querySelectorAll('.cell').forEach(function (cell, i) {
        const val = board[i];
        cell.className = 'cell';
        if (val === 'X') {
          cell.classList.add('x-mark');
          cell.textContent = '✕';
        } else if (val === 'O') {
          cell.classList.add('o-mark');
          cell.textContent = '◯';
        } else {
          cell.classList.add('empty');
          cell.textContent = '';
        }
        if (winLine && winLine.includes(i)) {
          cell.classList.add('winning');
        }
      });
    }

    function updateBadges() {
      if (gameOver) {
        badgeXEl.textContent = '—';
        badgeXEl.className = 'turn-badge badge-waiting';
        badgeOEl.textContent = '—';
        badgeOEl.className = 'turn-badge badge-waiting';
        return;
      }
      if (currentTurn === 'X') {
        badgeXEl.textContent = 'Current turn: X';
        badgeXEl.className = 'turn-badge badge-active';
        badgeOEl.textContent = 'Next turn';
        badgeOEl.className = 'turn-badge badge-waiting';
      } else {
        badgeOEl.textContent = 'Current turn: O';
        badgeOEl.className = 'turn-badge badge-active';
        badgeXEl.textContent = 'Next turn';
        badgeXEl.className = 'turn-badge badge-waiting';
      }
    }

    function updateScores() {
      scoreXEl.textContent = pluralWins(scores.X);
      scoreOEl.textContent = pluralWins(scores.O);
    }

    function onCellClick(e) {
      const idx = parseInt(e.currentTarget.dataset.index, 10);
      if (gameOver || board[idx]) return;

      board[idx] = currentTurn;

      const winLine = checkWinner(board, currentTurn);

      if (winLine) {
        gameOver = true;
        scores[currentTurn]++;
        renderCells(winLine);
        updateScores();
        updateBadges();
        const label = currentTurn === 'X' ? 'Player 1' : 'Player 2';
        statusEl.textContent = label + ' wins this round!';
        return;
      }

      if (board.every(function (v) { return v !== null; })) {
        gameOver = true;
        renderCells(null);
        updateBadges();
        statusEl.textContent = "It's a draw — well played!";
        return;
      }

      currentTurn = currentTurn === 'X' ? 'O' : 'X';
      renderCells(null);
      updateBadges();
    }

    function resetGame() {
      board = Array(9).fill(null);
      currentTurn = 'X';
      gameOver = false;
      statusEl.textContent = '';
      renderCells(null);
      updateBadges();
    }

    resetBtn.addEventListener('click', resetGame);

    buildBoard();
    updateScores();
    updateBadges();
  })();