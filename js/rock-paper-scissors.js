'use strict';
document.addEventListener('DOMContentLoaded', () => {
    const WIN_SCORE = 5;
    const BEATS = new Map([['rock', 'scissors'], ['paper', 'rock'], ['scissors', 'paper']]); // key beats value
    const ICON = { rock: '✊', paper: '✋', scissors: '✌️' };
    const buttons = document.querySelectorAll('.choice-btn');
    const feedback = document.getElementById('feedback');
    const pScore = document.getElementById('player-score');
    const cScore = document.getElementById('computer-score');
    let player, computer, over, round;

    const setFeedback = (symbol, msg, type = '') => {
        feedback.className = 'feedback ' + type;
        feedback.innerHTML = `<p>${symbol}</p><span>${msg}</span>`;
    };

    function play(choice) {
        if (over) return;
        round++;
        const options = [...BEATS.keys()];
        const comp = options[Math.floor(Math.random() * options.length)];
        const result = choice === comp ? 'draw' : (BEATS.get(choice) === comp ? 'win' : 'lose');

        switch (result) {
            case 'win': player++; break;
            case 'lose': computer++; break;
            default: break; // a draw gives no points
        }
        pScore.textContent = player;
        cScore.textContent = computer;

        const label = result === 'win' ? 'You win this round!' : result === 'lose' ? 'Computer wins this round.' : 'It is a draw!';
        setFeedback(`${ICON[choice]} vs ${ICON[comp]}`, label, result === 'draw' ? 'tie' : result);
        addResult(`Round ${round}: ${ICON[choice]} vs ${ICON[comp]} - ${result.toUpperCase()}`);

        if (player === WIN_SCORE || computer === WIN_SCORE) {
            over = true;
            buttons.forEach(b => { b.disabled = true; });
            const won = player === WIN_SCORE;
            setFeedback(won ? '★' : '✖', won ? 'You reached 5 points. You win the match!' : 'Computer reached 5 points. Press Restart to try again.', won ? 'win' : 'lose');
            addResult(`Match over: ${won ? 'You win' : 'Computer wins'} ${player}-${computer}`);
            playTone(won ? 660 : 180, 350);
        }
    }

    function reset() {
        player = 0; computer = 0; over = false; round = 0;
        pScore.textContent = 0;
        cScore.textContent = 0;
        buttons.forEach(b => { b.disabled = false; });
        setFeedback('⌁', "Pick your move. The computer's choice stays hidden until you choose.");
    }

    buttons.forEach(b => b.addEventListener('click', () => play(b.dataset.choice)));
    document.getElementById('restart-btn').addEventListener('click', reset);
    reset();
});
