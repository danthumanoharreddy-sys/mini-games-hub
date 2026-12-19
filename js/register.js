'use strict';
class Player {
    constructor(name) {
        this.name = name;
        this.score = 0;
        this.wins = 0;
    }
}
let player = null; // lives only while the page is open

const NAME_RE = /^[A-Za-z ]+$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function showError(input, msg) {
    let err = input.nextElementSibling;
    if (!err || !err.classList.contains('error')) {
        err = document.createElement('span');
        err.className = 'error';
        input.insertAdjacentElement('afterend', err);
    }
    err.textContent = msg;
}

function clearError(input) {
    const err = input.nextElementSibling;
    if (err && err.classList.contains('error')) err.remove();
}

function Form_Validate() {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const ageInput = document.getElementById('age');
    let ok = true;
    [nameInput, emailInput, ageInput].forEach(clearError);

    const name = nameInput.value.trim();
    if (name === '') { showError(nameInput, 'Name is required.'); ok = false; }
    else if (!NAME_RE.test(name)) { showError(nameInput, 'Use letters and spaces only.'); ok = false; }
    else if (name.length < 3) { showError(nameInput, 'Name must be at least 3 characters.'); ok = false; }

    const email = emailInput.value.trim();
    if (email === '') { showError(emailInput, 'Email is required.'); ok = false; }
    else if (!EMAIL_RE.test(email)) { showError(emailInput, 'Enter a valid email like alex@example.com.'); ok = false; }

    const age = Number(ageInput.value);
    if (ageInput.value.trim() === '') { showError(ageInput, 'Age is required.'); ok = false; }
    else if (!Number.isFinite(age) || age < 5 || age > 100) { showError(ageInput, 'Age must be a number between 5 and 100.'); ok = false; }
    return ok;
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('register-form');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const old = form.querySelector('.success');
        if (old) old.remove();
        if (!Form_Validate()) return;
        player = new Player(document.getElementById('name').value.trim());
        const msg = document.createElement('p');
        msg.className = 'success';
        msg.textContent = `Welcome, ${player.name}!`;
        form.appendChild(msg);
    });
    document.querySelector('.btn-secondary').addEventListener('click', () => { location.href = 'index.html#games'; });
});
