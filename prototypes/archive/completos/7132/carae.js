(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu-panel');
  if (menuButton && menu) {
    const closeMenu = () => {
      menu.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
    };
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      menu.classList.toggle('is-open', open);
      if (open) requestAnimationFrame(() => menu.querySelector('a')?.focus({ preventScroll: true }));
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuButton.focus();
      }
    });
    menu.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  }

  const roomButtons = [...document.querySelectorAll('[data-room]')];
  if (roomButtons.length) roomButtons.forEach(button => button.addEventListener('click', () => {
    roomButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const panels = [...document.querySelectorAll('.room-panel')];
    const target = Number(button.dataset.room);
    panels.forEach((panel, index) => {
      panel.style.opacity = target === index ? '1' : '.46';
      panel.style.transform = target === index ? 'translateY(-3px)' : 'translateY(0)';
    });
  }));

  const dialog = document.querySelector('.lightbox');
  if (dialog) {
    const image = dialog.querySelector('img');
    const caption = dialog.querySelector('p');
    document.querySelectorAll('[data-zoom]').forEach(control => control.addEventListener('click', () => {
      image.src = control.dataset.zoom;
      image.alt = control.dataset.caption || '';
      caption.textContent = control.dataset.caption || '';
      dialog.showModal();
    }));
    dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealTargets = document.querySelectorAll('.home-intro,.home-triptych,.coast-tease,.concept-detail,.villa-pool,.villa-garden,.room-panel,.coast-bottom,.gather-notes article,.contact-note');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('seen'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    revealTargets.forEach(target => { target.dataset.reveal = ''; observer.observe(target); });
    const parallax = document.querySelector('[data-parallax]');
    const depth = parallax?.querySelector('[data-depth]');
    if (parallax && depth) {
      let queued = false;
      const move = () => {
        const bounds = parallax.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height) * 2 - 1));
        depth.style.transform = `translate3d(0, ${progress * -18}px, 0) scale(1.04)`;
        queued = false;
      };
      window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(move); } }, { passive: true });
      move();
    }
  }
})();
