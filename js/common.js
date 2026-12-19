'use strict';
/* Shared helpers loaded on every game page (before the game's own script) */

function toggleRules() {
    const box = document.getElementById('rules-box');
    const btn = document.getElementById('rules-btn');
    if (box.style.display === 'none') {
        box.style.display = 'block';
        btn.innerHTML = 'Hide Rules';
    } else {
        box.style.display = 'none';
        btn.innerHTML = 'Show Rules';
    }
}

function addResult(message) {
    const list = document.getElementById('history-list');
    const empty = list.querySelector('.history-empty');
    if (empty) empty.remove();
    const item = document.createElement('li');
    item.className = 'history-item';
    item.appendChild(document.createTextNode(message));
    list.appendChild(item);
}

function clearHistory() {
    document.getElementById('history-list').innerHTML = '<li class="history-empty">No results yet</li>';
}

function playTone(freq, ms) {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        gain.gain.value = 0.05;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        setTimeout(() => { osc.stop(); ctx.close(); }, ms);
    } catch (e) { /* audio not supported */ }
}
