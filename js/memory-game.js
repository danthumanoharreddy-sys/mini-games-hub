'use strict';
document.addEventListener('DOMContentLoaded', () => {
    const SYMBOLS = ['🍎', '🚀', '🐱', '🎸', '⚽', '🌙'];
    const grid = document.getElementById('memory-grid');
    const feedback = document.getElementById('feedback');
    const movesEl = document.getElementById('moves');
    const pairsEl = document.getElementById('pairs');
    let cards, first, lock, moves;
    const matched = new Set();

    const setFeedback = (symbol, msg, type = '') => {
        feedback.className = 'feedback ' + type;
        feedback.innerHTML = `<p>${symbol}</p><span>${msg}</span>`;
    };

    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function flip(index) {
        const card = cards[index];
        if (lock || matched.has(index) || index === first) return; // locked, matched, or same card twice
        card.el.classList.add('flipped');

        if (first === null) { first = index; return; }

        moves++;
        movesEl.textContent = moves;
        const other = cards[first];
        if (other.value === card.value) {
            matched.add(first);
            matched.add(index);
            other.el.classList.add('matched');
            card.el.classList.add('matched');
            pairsEl.textContent = matched.size / 2;
            first = null;
            playTone(520, 120);
            if (matched.size === cards.length) {
                setFeedback('★', `You matched all pairs in ${moves} moves!`, 'win');
                addResult(`Game won in ${moves} moves`);
                playTone(760, 300);
            } else {
                setFeedback('✓', 'Match found!', 'win');
            }
        } else {
            lock = true;
            setFeedback('✖', 'Not a match. Cards flip back in 1 second.', 'lose');
            const a = first;
            first = null;
            setTimeout(() => {
                cards[a].el.classList.remove('flipped');
                card.el.classList.remove('flipped');
                lock = false;
            }, 1000);
        }
    }

    function newGame() {
        grid.innerHTML = '';
        matched.clear();
        first = null; lock = false; moves = 0;
        movesEl.textContent = 0;
        pairsEl.textContent = 0;
        setFeedback('⌁', 'Flip a card to begin...');
        cards = shuffle([...SYMBOLS, ...SYMBOLS]).map((value, index) => {
            const el = document.createElement('div');
            el.className = 'mem-card';
            el.innerHTML = `<div class="card-face card-front">?</div><div class="card-face card-back">${value}</div>`;
            el.addEventListener('click', () => flip(index));
            grid.appendChild(el);
            return { value, el };
        });
    }

    document.getElementById('restart-btn').addEventListener('click', newGame);
    newGame();
});
