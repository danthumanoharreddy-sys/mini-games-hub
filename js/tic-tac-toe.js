'use strict';
document.addEventListener('DOMContentLoaded', () => {
    const WINS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const cells = document.querySelectorAll('.cell');
    const feedback = document.getElementById('feedback');
    const score = { X: 0, O: 0, draw: 0 };
    const NAMES = { X: 'Player 1 (X)', O: 'Player 2 (O)' };
    let board, current, over, round = 0;

    const setFeedback = (symbol, msg, type = '') => {
        feedback.className = 'feedback ' + type;
        feedback.innerHTML = `<p>${symbol}</p><span>${msg}</span>`;
    };
    const showScore = () => {
        document.getElementById('score-x').textContent = score.X;
        document.getElementById('score-o').textContent = score.O;
        document.getElementById('score-draw').textContent = score.draw;
    };

    function place(i) {
        if (over || board[i]) return; // filled squares cannot change; board locked after a result
        board[i] = current;
        cells[i].textContent = current;
        cells[i].classList.add(current.toLowerCase(), 'pop');
        cells[i].disabled = true;
        playTone(current === 'X' ? 440 : 330, 80);

        const line = WINS.find(w => w.every(idx => board[idx] === current));
        if (line) {
            over = true;
            score[current]++;
            line.forEach(idx => cells[idx].classList.add('win'));
            cells.forEach(c => { c.disabled = true; });
            setFeedback('★', `${NAMES[current]} wins!`, 'win');
            addResult(`Game ${round}: ${NAMES[current]} wins`);
            playTone(700, 300);
        } else if (board.every(Boolean)) {
            over = true;
            score.draw++;
            setFeedback('=', 'It is a draw!', 'tie');
            addResult(`Game ${round}: Draw`);
        } else {
            current = current === 'X' ? 'O' : 'X';
            setFeedback('⌁', `${NAMES[current]}'s turn`);
        }
        showScore();
    }

    function newGame() {
        board = Array(9).fill('');
        current = 'X';
        over = false;
        round++;
        cells.forEach(c => {
            c.textContent = '';
            c.className = 'cell';
            c.disabled = false;
        });
        setFeedback('⌁', `${NAMES.X}'s turn`);
    }

    cells.forEach((c, i) => c.addEventListener('click', () => place(i)));
    document.getElementById('restart-btn').addEventListener('click', newGame);
    newGame();
    showScore();
});
