document.documentElement.classList.remove("no-js");
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.chapter-menu');
const menuLinks = [...menu.querySelectorAll('a')];
const chapters = [...document.querySelectorAll('[data-chapter]')];
const railCurrent = document.querySelector('.rail-current');
const railFill = document.querySelector('.rail-line i');
const motionButton = document.querySelector('[data-motion]');
const mediaReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const depthLayers = [...document.querySelectorAll('[data-depth]')];
const frames = [...document.querySelectorAll('.gallery-frame')];
const galleryStatus = document.querySelector('.gallery-status');
let motionEnabled = !mediaReduce.matches;
let activeChapter = '01';
let rafPending = false;
let touchStartX = 0;

const updateMotionButton = () => {
  motionButton.setAttribute('aria-pressed', String(!motionEnabled));
  motionButton.querySelector('span').textContent = motionEnabled ? 'Activo' : 'Fijo';
};

function closeMenu(restoreFocus = false) {
  menuButton.setAttribute('aria-expanded', 'false');
  menu.classList.remove('is-open');
  menu.setAttribute('inert', '');
  if (restoreFocus) menuButton.focus();
}

menuButton.addEventListener('click', () => {
  const opening = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(opening));
  menu.classList.toggle('is-open', opening);
  if (opening) {
    menu.removeAttribute('inert');
    menuLinks[0].focus();
  } else {
    menu.setAttribute('inert', '');
  }
});

menuLinks.forEach((link) => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
  if (event.key === 'ArrowRight' && document.activeElement.closest('.gallery-strip')) showFrame(currentFrame + 1);
  if (event.key === 'ArrowLeft' && document.activeElement.closest('.gallery-strip')) showFrame(currentFrame - 1);
});

const chapterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    activeChapter = entry.target.dataset.chapter;
    const index = Number(activeChapter);
    railCurrent.textContent = activeChapter;
    railFill.style.setProperty('--progress', String((index / chapters.length) * 100));
    menuLinks.forEach((link) => {
      const current = link.hash === `#${entry.target.id}`;
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-42% 0px -42% 0px', threshold: 0 });
chapters.forEach((chapter) => chapterObserver.observe(chapter));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

function renderDepth() {
  rafPending = false;
  if (!motionEnabled || mediaReduce.matches) {
    depthLayers.forEach((layer) => layer.style.removeProperty('--parallax-y'));
    return;
  }
  const center = window.innerHeight * 0.5;
  depthLayers.forEach((layer) => {
    const rect = layer.getBoundingClientRect();
    const offset = rect.top + rect.height * 0.5 - center;
    const depth = Number(layer.dataset.depth || 0);
    const mobileScale = window.innerWidth < 801 ? 0.55 : 1;
    const amount = Math.max(-18, Math.min(18, offset * depth * -0.035 * mobileScale));
    layer.style.setProperty('--parallax-y', `${amount.toFixed(2)}px`);
  });
}

function requestDepth() {
  if (!rafPending) {
    rafPending = true;
    window.requestAnimationFrame(renderDepth);
  }
}
window.addEventListener('scroll', requestDepth, { passive: true });
window.addEventListener('resize', requestDepth);

motionButton.addEventListener('click', () => {
  motionEnabled = !motionEnabled;
  document.body.classList.toggle('motion-off', !motionEnabled);
  updateMotionButton();
  requestDepth();
});
mediaReduce.addEventListener('change', (event) => {
  if (event.matches) {
    motionEnabled = false;
    document.body.classList.add('motion-off');
  } else {
    motionEnabled = true;
    document.body.classList.remove('motion-off');
  }
  updateMotionButton();
  requestDepth();
});

let currentFrame = 0;
function showFrame(next) {
  currentFrame = (next + frames.length) % frames.length;
  frames.forEach((frame, index) => {
    frame.classList.toggle('is-active', index === currentFrame);
    frame.setAttribute('aria-hidden', String(index !== currentFrame));
  });
  galleryStatus.innerHTML = `${String(currentFrame + 1).padStart(2, '0')} <i>/</i> ${String(frames.length).padStart(2, '0')}`;
}
document.querySelector('.gallery-prev').addEventListener('click', () => showFrame(currentFrame - 1));
document.querySelector('.gallery-next').addEventListener('click', () => showFrame(currentFrame + 1));
const gallery = document.querySelector('.gallery-strip');
gallery.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
gallery.addEventListener('touchend', (event) => {
  const delta = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 40) showFrame(currentFrame + (delta < 0 ? 1 : -1));
}, { passive: true });

updateMotionButton();
showFrame(0);
requestDepth();
