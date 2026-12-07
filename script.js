const openBtn = document.getElementById('open-btn');
const gateOverlay = document.getElementById('gate-overlay');
const bgMusic = document.getElementById('bg-music');
const muteBtn = document.getElementById('mute-btn');

// 1. Open Doors & Start Music on Click
openBtn.addEventListener('click', () => {
  gateOverlay.classList.add('opened');
  muteBtn.classList.remove('hidden');
  
  // Play audio safely (if music.mp3 is present)
  bgMusic.play().catch(() => {
    console.log('Add a music.mp3 file in the folder to enable sound.');
  });
});

// 2. Toggle Mute/Unmute
muteBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    muteBtn.textContent = '🔊';
  } else {
    bgMusic.pause();
    muteBtn.textContent = '🔇';
  }
});

// 3. Live Wedding Countdown (Set your target date here)
const weddingDate = new Date('October 24, 2026 11:30:00').getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance < 0) return;

  document.getElementById('days').innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
  document.getElementById('hours').innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  document.getElementById('mins').innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  document.getElementById('secs').innerText = Math.floor((distance % (1000 * 60)) / 1000);
}, 1000);