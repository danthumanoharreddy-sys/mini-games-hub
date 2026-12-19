'use strict';
document.addEventListener('DOMContentLoaded', () => {
    const MAX = 7;
    const input = document.getElementById('guess-input');
    const btn = document.getElementById('guess-btn');
    const feedback = document.getElementById('feedback');
    const guessList = document.getElementById('guess-list');
    const dots = document.querySelectorAll('.dot');
    const count = document.querySelector('.attempt-count span');
    let secret, left, over, round = 0;

    const setFeedback = (symbol, msg, type = '') => {
        feedback.className = 'feedback ' + type;
        feedback.innerHTML = `<p>${symbol}</p><span>${msg}</span>`;
    };
    const renderDots = () => {
        dots.forEach((d, i) => d.classList.toggle('active', i < left));
        count.textContent = left;
    };

    function validate(value) {
        if (value.trim() === '') throw new Error('Please enter a number first.');
        const n = Number(value);
        if (!Number.isInteger(n)) throw new Error('Only whole numbers are allowed.');
        if (n < 1 || n > 100) throw new Error('Number must be between 1 and 100.');
        return n;
    }

    function addGuess(n, mark) {
        const empty = guessList.querySelector('.history-empty');
        if (empty) empty.remove();
        const item = document.createElement('span');
        item.className = 'history-item';
        item.textContent = `${n} ${mark}`;
        guessList.appendChild(item);
    }

    function endGame(message) {
        over = true;
        input.disabled = true;
        btn.disabled = true;
        addResult(message);
    }

    function newRound() {
        secret = Math.floor(Math.random() * 100) + 1;
        left = MAX;
        over = false;
        round++;
        input.disabled = false;
        btn.disabled = false;
        input.value = '';
        guessList.innerHTML = '<span class="history-empty">No guesses yet</span>';
        setFeedback('⌁', 'Waiting for your guess...');
        renderDots();
        input.focus();
    }

    function submit() {
        if (over) return;
        let n;
        try {
            n = validate(input.value);
        } catch (err) {
            setFeedback('⚠', err.message, 'lose'); // no attempt is used
            return;
        }
        left--;
        if (n === secret) {
            addGuess(n, '✓');
            setFeedback('★', `You got it! The number was ${secret}. Attempts used: ${MAX - left}.`, 'win');
            playTone(660, 250);
            endGame(`Round ${round}: Won in ${MAX - left} attempts (number ${secret})`);
        } else {
            const high = n > secret;
            addGuess(n, high ? '▼' : '▲');
            if (left === 0) {
                setFeedback('✖', `Out of attempts! The number was ${secret}.`, 'lose');
                playTone(180, 400);
                endGame(`Round ${round}: Lost (number was ${secret})`);
            } else {
                setFeedback(high ? '▼' : '▲', high ? 'Too high! Try a lower number.' : 'Too low! Try a higher number.', 'tie');
            }
        }
        renderDots();
        input.value = '';
        if (!over) input.focus();
    }

    btn.addEventListener('click', submit);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
    document.getElementById('restart-btn').addEventListener('click', newRound);
    newRound();
});
