const controls = document.querySelectorAll('[data-mode]');
const note = document.querySelector('.switch-note');
const layers = [...document.querySelectorAll('.depth-layer')];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let mode = 'depth';
let ticking = false;

function renderParallax() {
  if (mode === 'still' || reduceMotion.matches) {
    layers.forEach((layer) => { layer.style.removeProperty('--parallax-y'); });
    ticking = false;
    return;
  }
  const center = window.innerHeight * 0.5;
  layers.forEach((layer) => {
    const distance = layer.getBoundingClientRect().top + layer.offsetHeight * 0.5 - center;
    const depth = Number(layer.dataset.depth || 0);
    layer.style.setProperty('--parallax-y', `${Math.max(-18, Math.min(18, distance * depth * -0.035))}px`);
  });
  ticking = false;
}

function requestRender() {
  if (!ticking) {
    ticking = true;
    window.requestAnimationFrame(renderParallax);
  }
}

controls.forEach((button) => {
  button.addEventListener('click', () => {
    mode = button.dataset.mode;
    document.body.dataset.mode = mode;
    controls.forEach((control) => control.setAttribute('aria-pressed', String(control === button)));
    note.textContent = mode === 'still' ? 'Misma escena, composición fija' : 'Desplazamiento sutil en tres planos';
    requestRender();
  });
});

window.addEventListener('scroll', requestRender, { passive: true });
window.addEventListener('resize', requestRender);
reduceMotion.addEventListener('change', requestRender);
requestRender();
