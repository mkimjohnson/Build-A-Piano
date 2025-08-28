const keys = document.querySelectorAll('.key');

keys.forEach((key) => {
  const noteAudio = document.getElementById(key.dataset.note);

  // Add ended listener once
  noteAudio.addEventListener('ended', () => {
    key.classList.remove('active');
  });

  // Add click listener
  key.addEventListener('click', () => playNote(key));
});

function playNote(key) {
  const noteAudio = document.getElementById(key.dataset.note);
  noteAudio.currentTime = 0; // allows rapid clicking
  noteAudio.play();
  key.classList.add('active'); // apply the active class
}

const PINK_KEYS = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];
const PURPLE_KEYS = ['s', 'd', 'g', 'h', 'j'];

const pinkKeys = document.querySelectorAll('.key.pink');
const purpleKeys = document.querySelectorAll('.key.purple');

document.addEventListener('keydown', (e) => {
  // Get the key that triggered the event
  const key = e.key;
  const pinkKeyIndex = PINK_KEYS.indexOf(key);
  const purpleKeyIndex = PURPLE_KEYS.indexOf(key);

  if (e.repeat) {
    return;
  }

  if (pinkKeyIndex > -1) {
    playNote(pinkKeys[pinkKeyIndex]);
  }

  if (purpleKeyIndex > -1) {
    playNote(purpleKeys[purpleKeyIndex]);
  }

});