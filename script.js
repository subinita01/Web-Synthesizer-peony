const notes = [
  { note: 'C4',  freq: 261.63, type: 'white', key: 'a' },
  { note: 'C#4', freq: 277.18, type: 'black', key: null },
  { note: 'D4',  freq: 293.66, type: 'white', key: 's' },
  { note: 'D#4', freq: 311.13, type: 'black', key: null },
  { note: 'E4',  freq: 329.63, type: 'white', key: 'd' },
  { note: 'F4',  freq: 349.23, type: 'white', key: 'f' },
  { note: 'F#4', freq: 369.99, type: 'black', key: null },
  { note: 'G4',  freq: 392.00, type: 'white', key: 'g' },
  { note: 'G#4', freq: 415.30, type: 'black', key: null },
  { note: 'A4',  freq: 440.00, type: 'white', key: 'h' },
  { note: 'A#4', freq: 466.16, type: 'black', key: null },
  { note: 'B4',  freq: 493.88, type: 'white', key: 'j' },
  { note: 'C5',  freq: 523.25, type: 'white', key: 'k' },
];

const keyMap = {};
notes.forEach(n => { if (n.key) keyMap[n.key] = n; });

let audioCtx = null;
const activeNodes = {};

function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function startNote(noteObj, keyEl) {
  if (activeNodes[noteObj.note]) return;
  try {
    const ctx = getAudioCtx();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = document.getElementById('waveform').value;
    oscillator.frequency.setValueAtTime(noteObj.freq, ctx.currentTime);

    const volume = parseFloat(document.getElementById('volume').value);
    gainNode.gain.setValueAtTime(volume, ctx.currentTime);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.start();

    activeNodes[noteObj.note] = { oscillator, gainNode };
    keyEl.classList.add('active');
  } catch (err) {
    console.error('Audio error:', err);
    const hint = document.querySelector('.hint');
    if (hint) hint.textContent = 'Audio playback is not supported in this browser.';
  }
}

function stopNote(noteObj, keyEl) {
  const node = activeNodes[noteObj.note];
  if (!node) return;
  const ctx = getAudioCtx();
  node.gainNode.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
  node.oscillator.stop(ctx.currentTime + 0.2);
  delete activeNodes[noteObj.note];
  keyEl.classList.remove('active');
}

// Build keyboard DOM
const keyboard = document.getElementById('keyboard');
notes.forEach(noteObj => {
  const key = document.createElement('div');
  key.classList.add('key', noteObj.type);
  key.dataset.note = noteObj.note;
  key.setAttribute('aria-label', noteObj.note);

  const label = document.createElement('span');
  label.textContent = noteObj.key ? noteObj.key.toUpperCase() : noteObj.note;
  key.appendChild(label);

  key.addEventListener('mousedown', () => startNote(noteObj, key));
  key.addEventListener('mouseup', () => stopNote(noteObj, key));
  key.addEventListener('mouseleave', () => stopNote(noteObj, key));

  keyboard.appendChild(key);
});

// Keyboard input
document.addEventListener('keydown', e => {
  if (e.repeat) return;
  const noteObj = keyMap[e.key.toLowerCase()];
  if (!noteObj) return;
  const keyEl = document.querySelector(`[data-note="${noteObj.note}"]`);
  startNote(noteObj, keyEl);
});

document.addEventListener('keyup', e => {
  const noteObj = keyMap[e.key.toLowerCase()];
  if (!noteObj) return;
  const keyEl = document.querySelector(`[data-note="${noteObj.note}"]`);
  stopNote(noteObj, keyEl);
});
