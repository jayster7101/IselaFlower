const loveButton = document.querySelector('#love-button');
const hearts = document.querySelector('#hearts');
const status = document.querySelector('#love-status');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let cleanupTimer;
loveButton.addEventListener('click', () => {
  status.textContent = 'All the flowers in the world, and I’d still pick you. ♡';
  if (reducedMotion.matches) return;
  // Replace the previous burst so repeated taps never accumulate particles.
  hearts.replaceChildren();
  window.clearTimeout(cleanupTimer);
  const colors = ['#b85f81', '#e8a1b7', '#cd829b', '#e0b7a0'];
  for (let i = 0; i < 24; i += 1) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = i % 3 === 0 ? '♡' : '♥';
    heart.style.setProperty('--left', `${Math.random() * 100}%`);
    heart.style.setProperty('--size', `${14 + Math.random() * 22}px`);
    heart.style.setProperty('--color', colors[i % colors.length]);
    heart.style.setProperty('--duration', `${3 + Math.random() * 2}s`);
    heart.style.setProperty('--drift', `${Math.random() * 120 - 60}px`);
    hearts.append(heart);
  }
  cleanupTimer = window.setTimeout(() => hearts.replaceChildren(), 5100);
});
