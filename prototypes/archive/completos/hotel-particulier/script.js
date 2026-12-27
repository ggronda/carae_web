document.documentElement.classList.remove('no-js');

const menu = document.querySelector('.menu-panel');
const menuButton = document.querySelector('.menu-trigger');
const menuClose = document.querySelector('.menu-close');
if (menu && menuButton && menuClose) {
  menuButton.addEventListener('click', () => {
    menu.showModal();
    menuButton.setAttribute('aria-expanded', 'true');
    menu.querySelector('nav a')?.focus();
  });
  menuClose.addEventListener('click', () => menu.close());
  menu.addEventListener('close', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.focus();
  });
  menu.addEventListener('click', event => {
    if (event.target === menu) menu.close();
  });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16, rootMargin: '0px 0px -5% 0px' });
  revealItems.forEach(item => revealObserver.observe(item));
} else revealItems.forEach(item => item.classList.add('is-visible'));

const driftingImages = [...document.querySelectorAll('.drift')];
let driftFrame = 0;
const moveImages = () => {
  if (driftFrame) return;
  driftFrame = requestAnimationFrame(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      driftingImages.forEach(image => {
        const bounds = image.getBoundingClientRect();
        if (bounds.bottom > -100 && bounds.top < innerHeight + 100) {
          const progress = (innerHeight - bounds.top) / (innerHeight + bounds.height);
          const amount = Math.max(-1, Math.min(1, progress - .5));
          image.style.setProperty('--scroll-shift', `${amount * -14}px`);
          image.style.transform = `translate3d(0, ${amount * -14}px, 0) scale(${image.closest('.threshold') ? 1.05 + Math.abs(amount) * .025 : 1.035})`;
        }
      });
    }
    driftFrame = 0;
  });
};
addEventListener('scroll', moveImages, { passive: true });
addEventListener('resize', moveImages, { passive: true });

const choices = [...document.querySelectorAll('.room-choice')];
const choiceStatus = document.querySelector('.choice-status');
choices.forEach(choice => choice.addEventListener('click', () => {
  const wasSelected = choice.getAttribute('aria-pressed') === 'true';
  choices.forEach(item => {
    item.setAttribute('aria-pressed', 'false');
    item.querySelector('b').textContent = '＋';
  });
  if (wasSelected) {
    choiceStatus.textContent = 'Elige una escena para destacar. Este gesto es solo visual y no consulta disponibilidad.';
  } else {
    choice.setAttribute('aria-pressed', 'true');
    choice.querySelector('b').textContent = '✓';
    choiceStatus.textContent = `Escena ${choice.dataset.choice} destacada. No se ha consultado ni reservado una estancia.`;
  }
}));

const galleryButtons = [...document.querySelectorAll('.gallery-open')];
const lightbox = document.querySelector('.lightbox');
if (lightbox && galleryButtons.length) {
  const enlargedImage = lightbox.querySelector('img');
  const caption = lightbox.querySelector('p');
  let galleryIndex = 0;
  const showImage = index => {
    galleryIndex = (index + galleryButtons.length) % galleryButtons.length;
    const button = galleryButtons[galleryIndex];
    enlargedImage.src = button.dataset.large;
    caption.textContent = button.dataset.caption;
  };
  galleryButtons.forEach((button, index) => button.addEventListener('click', () => {
    showImage(index);
    lightbox.showModal();
    lightbox.querySelector('.lightbox-close').focus();
  }));
  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showImage(galleryIndex - 1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => showImage(galleryIndex + 1));
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') showImage(galleryIndex + 1);
    if (event.key === 'ArrowLeft') showImage(galleryIndex - 1);
  });
}
