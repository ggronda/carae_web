const hero = document.querySelector('.variant-montage .hero');
const frame = document.querySelector('.scroll-scale');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateScale() {
  if (!hero || !frame) return;
  const bounds = hero.getBoundingClientRect();
  const available = Math.max(1, bounds.height - window.innerHeight * 0.72);
  const progress = Math.min(1, Math.max(0, -bounds.top / available));
  frame.style.setProperty('--scale', motion.matches ? '1' : (1 - progress * 0.075).toFixed(3));
}

window.addEventListener('scroll', updateScale, { passive: true });
window.addEventListener('resize', updateScale);
motion.addEventListener('change', updateScale);
updateScale();
