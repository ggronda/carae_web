(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu-panel');
  if (menuButton && menu) {
    const setMenu = open => {
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.querySelector('.menu-label').textContent = open ? 'Cerrar' : 'Menú';
      menu.classList.toggle('is-open', open);
      menu.inert = !open;
      document.body.classList.toggle('menu-open', open);
      if (open) menu.querySelector('a[aria-current="page"]')?.focus();
      else menuButton.focus();
    };
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', event => { if (event.target === menu) setMenu(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') setMenu(false);
    });
  }

  // Reveal individual editorial sections as they enter the reading field.
  const revealTargets = document.querySelectorAll('.concept-text, .concept-detail, .villa-intro, .villa-gallery, .villa-billiards, .room, .room-detail-strip, .coast-copy, .coast-diptych, .gather-hero, .gather-columns article, .contact-body, .contact-location');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
    }), { threshold: .12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach(el => { el.dataset.reveal = ''; revealObserver.observe(el); });
  } else revealTargets.forEach(el => el.classList.add('is-visible'));

  // Subtle depth movement is bounded and follows the page scroll without blocking it.
  const scenes = [...document.querySelectorAll('[data-scene]')];
  if (!reduceMotion && scenes.length) {
    let ticking = false;
    const moveScenes = () => {
      const vh = window.innerHeight;
      for (const scene of scenes) {
        const image = scene.querySelector('img');
        const rect = scene.getBoundingClientRect();
        if (image && rect.bottom > 0 && rect.top < vh) {
          const progress = (vh - rect.top) / (vh + rect.height) - .5;
          image.style.transform = `translate3d(0, ${Math.max(-18, Math.min(18, progress * 36)).toFixed(1)}px, 0)`;
        }
      }
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(moveScenes); ticking = true; } }, { passive: true });
    moveScenes();
  }

  // Expand room-specific notes without removing either room from the page flow.
  document.querySelectorAll('.detail-button').forEach(button => button.addEventListener('click', () => {
    const detail = document.getElementById(button.getAttribute('aria-controls'));
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('span').textContent = open ? '−' : '＋';
    detail.hidden = !open;
    if (open) detail.animate?.([{ opacity: 0, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }], { duration: reduceMotion ? 1 : 280, easing: 'ease-out' });
  }));

  // A native dialog provides keyboard, touch and Escape handling for the villa gallery.
  const dialog = document.querySelector('.lightbox');
  const galleryButtons = [...document.querySelectorAll('[data-gallery]')];
  if (dialog && galleryButtons.length) {
    const image = dialog.querySelector('img');
    const caption = dialog.querySelector('figcaption');
    const count = dialog.querySelector('.lightbox-count');
    const items = galleryButtons.map(button => ({ src: button.querySelector('img').src, alt: button.querySelector('img').alt }));
    let current = 0;
    const render = () => { image.src = items[current].src; image.alt = items[current].alt; caption.textContent = items[current].alt; count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`; };
    const change = step => { current = (current + step + items.length) % items.length; render(); };
    galleryButtons.forEach(button => button.addEventListener('click', () => { current = Number(button.dataset.gallery); render(); dialog.showModal(); }));
    dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
    dialog.querySelector('.lightbox-prev').addEventListener('click', () => change(-1));
    dialog.querySelector('.lightbox-next').addEventListener('click', () => change(1));
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', event => { if (event.key === 'ArrowRight') change(1); if (event.key === 'ArrowLeft') change(-1); });
  }
})();
