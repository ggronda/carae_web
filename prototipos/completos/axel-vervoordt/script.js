(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menu = document.querySelector('.menu');
  const menuButton = document.querySelector('.menu-toggle');
  const transition = document.createElement('div');
  transition.className = 'page-transition';
  transition.setAttribute('aria-hidden', 'true');
  document.body.append(transition);

  function setMenu(open) {
    if (!menu || !menuButton) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.querySelector('.menu-label').textContent = open ? 'Cerrar' : 'Recorrer';
    menu.classList.toggle('is-open', open);
    menu.inert = !open;
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
    if (open) menu.querySelector('a')?.focus();
    else menuButton.focus();
  }

  menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  menu?.addEventListener('click', (event) => {
    if (event.target === menu) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') setMenu(false);
  });

  if (!reduceMotion) {
    document.querySelectorAll('a[href$=".html"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const target = new URL(link.href, window.location.href);
        if (target.origin !== window.location.origin || target.pathname === window.location.pathname) return;
        event.preventDefault();
        setMenu(false);
        document.body.classList.add('is-leaving');
        window.setTimeout(() => { window.location.href = target.href; }, 390);
      });
    });
  }

  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const scenes = [...document.querySelectorAll('.image-scene')];
  let sceneTicking = false;
  function moveScenes() {
    const viewportHeight = window.innerHeight || 1;
    scenes.forEach((scene) => {
      const bounds = scene.parentElement.getBoundingClientRect();
      const progress = (bounds.top + bounds.height / 2 - viewportHeight / 2) / (viewportHeight + bounds.height);
      const depth = Number(scene.dataset.depth || 0.1);
      scene.style.transform = `translate3d(0, ${-progress * bounds.height * depth}px, 0) scale(1.05)`;
    });
    sceneTicking = false;
  }
  if (scenes.length && !reduceMotion) {
    moveScenes();
    window.addEventListener('scroll', () => {
      if (!sceneTicking) {
        window.requestAnimationFrame(moveScenes);
        sceneTicking = true;
      }
    }, { passive: true });
    window.addEventListener('resize', moveScenes, { passive: true });
  }

  document.querySelectorAll('[data-gallery]').forEach((gallery) => {
    const slides = [...gallery.querySelectorAll('.gallery-slide')];
    const count = gallery.querySelector('.gallery-count b');
    let active = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
    let startX = null;
    const show = (next) => {
      active = (next + slides.length) % slides.length;
      slides.forEach((slide, index) => {
        const isActive = index === active;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
      });
      if (count) count.textContent = String(active + 1).padStart(2, '0');
    };
    gallery.querySelector('[data-gallery-prev]')?.addEventListener('click', () => show(active - 1));
    gallery.querySelector('[data-gallery-next]')?.addEventListener('click', () => show(active + 1));
    gallery.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(active - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(active + 1); }
    });
    gallery.addEventListener('pointerdown', (event) => { startX = event.clientX; }, { passive: true });
    gallery.addEventListener('pointerup', (event) => {
      if (startX === null) return;
      const distance = event.clientX - startX;
      if (Math.abs(distance) > 42) show(active + (distance < 0 ? 1 : -1));
      startX = null;
    }, { passive: true });
    show(active);
  });
})();
