document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
const currentPage = location.pathname.split('/').pop() || 'index.html';
menu?.querySelectorAll('a[href]').forEach(link => {
  if (link.getAttribute('href') === currentPage) link.setAttribute('aria-current', 'page');
});

function closeMenu() {
  if (!menuButton || !menu) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menu.classList.remove('is-open');
  menu.inert = true;
  document.body.classList.remove('menu-open');
  menuButton.focus();
}

if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    const opening = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(opening));
    menu.classList.toggle('is-open', opening);
    menu.inert = !opening;
    document.body.classList.toggle('menu-open', opening);
    if (opening) menu.querySelector('a')?.focus();
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) {
      menu.classList.remove('is-open');
      menu.inert = true;
      document.body.classList.remove('menu-open');
    }
  });
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') closeMenu();
});

// Cada capítulo entra en escena al llegar a él, con una revelación de recorte propia.
const scenes = [...document.querySelectorAll('.scene')];
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const sceneObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        sceneObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.13, rootMargin: '0px 0px -5% 0px' });
  scenes.forEach(scene => sceneObserver.observe(scene));
} else scenes.forEach(scene => scene.classList.add('is-visible'));

// Desplazamiento lento de la fotografía dentro del marco, limitado para tacto y teclado.
const parallaxFrames = [...document.querySelectorAll('[data-parallax]')];
if (parallaxFrames.length && !reduceMotion.matches && matchMedia('(pointer: fine)').matches) {
  let queued = false;
  const moveParallax = () => {
    const mid = window.innerHeight * 0.5;
    parallaxFrames.forEach(frame => {
      const rect = frame.getBoundingClientRect();
      const distance = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - mid) / window.innerHeight));
      frame.style.setProperty('--depth', `${distance * -2.4}%`);
    });
    queued = false;
  };
  window.addEventListener('scroll', () => {
    if (!queued) {
      requestAnimationFrame(moveParallax);
      queued = true;
    }
  }, { passive: true });
  moveParallax();
}

// Galería de habitaciones: flechas, Escape y cierre devuelven el foco a su origen.
const gallery = document.querySelector('.gallery');
if (gallery) {
  const galleryImage = gallery.querySelector('figure img');
  const counter = gallery.querySelector('.gallery-count');
  const photos = [...document.querySelectorAll('.room-photo img')].map(image => ({
    src: image.getAttribute('src'),
    alt: image.alt
  }));
  const openers = [...document.querySelectorAll('.expand-image')];
  let activeIndex = 0;
  let returnFocus = null;
  const paintGallery = () => {
    const photo = photos[activeIndex];
    galleryImage.src = photo.src;
    galleryImage.alt = photo.alt;
    counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;
  };
  const openGallery = index => {
    activeIndex = index;
    returnFocus = openers[index];
    paintGallery();
    gallery.hidden = false;
    document.body.style.overflow = 'hidden';
    gallery.querySelector('.gallery-close').focus();
  };
  const closeGallery = () => {
    gallery.hidden = true;
    document.body.style.overflow = '';
    returnFocus?.focus();
  };
  openers.forEach(button => button.addEventListener('click', () => openGallery(Number(button.dataset.gallery))));
  gallery.querySelector('.gallery-close').addEventListener('click', closeGallery);
  gallery.querySelector('.gallery-prev').addEventListener('click', () => {
    activeIndex = (activeIndex - 1 + photos.length) % photos.length;
    paintGallery();
  });
  gallery.querySelector('.gallery-next').addEventListener('click', () => {
    activeIndex = (activeIndex + 1) % photos.length;
    paintGallery();
  });
  gallery.addEventListener('click', event => {
    if (event.target === gallery) closeGallery();
  });
  document.addEventListener('keydown', event => {
    if (gallery.hidden) return;
    if (event.key === 'Escape') closeGallery();
    if (event.key === 'ArrowLeft') gallery.querySelector('.gallery-prev').click();
    if (event.key === 'ArrowRight') gallery.querySelector('.gallery-next').click();
    if (event.key === 'Tab') {
      const controls = [...gallery.querySelectorAll('button')];
      const first = controls[0];
      const last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

// Un fade breve mantiene continuidad entre capítulos; los enlaces siguen disponibles sin JS.
if (!reduceMotion.matches) {
  document.querySelectorAll('a[href$=".html"]').forEach(link => {
    if (link.target || link.origin !== location.origin) return;
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const destination = new URL(link.href);
      if (destination.pathname === location.pathname) return;
      event.preventDefault();
      document.body.classList.add('page-leave');
      window.setTimeout(() => { location.href = destination.href; }, 135);
    });
  });
}
