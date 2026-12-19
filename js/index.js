'use strict';
/* Game data as a JSON string, turned into Bootstrap cards */
let gamesData = '{"games": [' +
'{"name": "Number Guessing", "level": "Easy", "page": "games/number-guessing.html", "img": "images/number-game.svg", "desc": "Guess the secret number in 7 attempts and win."},' +
'{"name": "Rock Paper Scissors", "level": "Easy", "page": "games/rock-paper-scissors.html", "img": "images/rock-paper-scissors.svg", "desc": "Battle the computer in the timeless classic. The first player to 5 points takes the crown!"},' +
'{"name": "Memory Card Flip", "level": "Medium", "page": "games/memory-game.html", "img": "images/memory-game.svg", "desc": "Test your visual memory! Flip 12 cards and match all 6 pairs in minimum moves."},' +
'{"name": "Tic Tac Toe", "level": "Medium", "page": "games/tic-tac-toe.html", "img": "images/tic-tac-toe.svg", "desc": "Bonus 2-player showdown! Connect 3 symbols horizontally, vertically, or diagonally."}]}';

document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('games-list');
    let data;
    try {
        data = JSON.parse(gamesData);
    } catch (err) {
        list.textContent = 'Could not load the games list.';
        return;
    }
    data.games.forEach(game => {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6 col-12';
        col.innerHTML = `
            <div class="games">
                <div class="images"><img src="${game.img}" alt="${game.name}"></div>
                <div class="game-details">
                    <h3>${game.name}</h3>
                    <span class="${game.level.toLowerCase()}">${game.level}</span>
                    <p>${game.desc}</p>
                    <button>Play Game</button>
                </div>
            </div>`;
        col.querySelector('button').addEventListener('click', () => { location.href = game.page; });
        list.appendChild(col);
    });

    document.querySelector('.button1').addEventListener('click', () => {
        document.getElementById('games').scrollIntoView({ behavior: 'smooth' });
    });
    document.querySelector('.button2').addEventListener('click', () => { location.href = 'register.html'; });
});
