(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The full-screen index is a navigable overlay with a keyboard-safe return path.
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu');
  const close = document.querySelector('.menu-close');
  let returnTo = null;
  const openMenu = () => {
    returnTo = document.activeElement;
    menu.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    close.focus();
    document.body.classList.add('menu-open');
  };
  const closeMenu = () => {
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    (returnTo || toggle).focus();
  };
  if (toggle && menu && close) {
    toggle.addEventListener('click', openMenu);
    close.addEventListener('click', closeMenu);
    menu.addEventListener('click', (event) => { if (event.target === menu) closeMenu(); });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !menu.hidden) closeMenu();
      if (event.key === 'Tab' && !menu.hidden) {
        const items = [...menu.querySelectorAll('a,button')];
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
  }

  // Chapters reveal on entry, with a static visible state under reduced motion.
  const revealItems = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) revealItems.forEach((item) => item.classList.add('is-visible'));
  else {
    const observer = new IntersectionObserver((entries, obs) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }

  // A close material detail opens toward a wide landscape as the visitor scrolls.
  const focusScene = document.querySelector('[data-focus]');
  if (focusScene && !reduced) {
    let ticking = false;
    const updateFocus = () => {
      const box = focusScene.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - box.top) / (window.innerHeight + box.height * 0.35)));
      focusScene.style.setProperty('--focus', progress.toFixed(3));
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { window.requestAnimationFrame(updateFocus); ticking = true; } }, { passive: true });
    updateFocus();
  }

  // The two actual room images stay side by side; these controls change emphasis only.
  const rooms = [...document.querySelectorAll('.room-view')];
  if (rooms.length) {
    let current = 0;
    const count = document.querySelector('.room-count');
    const show = (next) => {
      current = (next + rooms.length) % rooms.length;
      rooms.forEach((room, index) => {
        room.classList.toggle('is-selected', index === current);
        room.setAttribute('aria-current', index === current ? 'true' : 'false');
      });
      if (count) count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(rooms.length).padStart(2, '0')}`;
    };
    document.querySelector('.room-prev')?.addEventListener('click', () => show(current - 1));
    document.querySelector('.room-next')?.addEventListener('click', () => show(current + 1));
    document.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || !document.querySelector('.room-comparison').contains(document.activeElement)) return;
      event.preventDefault(); show(current + (event.key === 'ArrowRight' ? 1 : -1));
    });
    show(0);
  }
})();
