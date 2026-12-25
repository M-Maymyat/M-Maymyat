const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

// Gentle scroll parallax: the sky layers move at different speeds.
const sky = document.querySelector('.sky-scene');
let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    sky.style.backgroundPosition = `center ${y * 0.12}px`;
    document.querySelectorAll('.cloud').forEach((cloud, index) => {
      cloud.style.translate = `0 ${y * (0.035 + index * 0.012)}px`;
    });
    ticking = false;
  });
}, { passive: true });
