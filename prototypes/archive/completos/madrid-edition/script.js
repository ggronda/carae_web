(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menu = document.querySelector('.menu');
  const toggle = document.querySelector('.menu-toggle');
  const menuLinks = [...(menu?.querySelectorAll('a') ?? [])];

  if (menu && toggle) {
    const closeMenu = (restoreFocus = true) => {
      menu.classList.remove('open');
      menu.inert = true;
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
      if (restoreFocus) toggle.focus();
    };
    toggle.addEventListener('click', () => {
      const opening = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(opening));
      menu.inert = !opening;
      menu.classList.toggle('open', opening);
      document.body.classList.toggle('menu-open', opening);
      if (opening) {
        window.setTimeout(() => {
          if (menu.classList.contains("open")) menuLinks[0]?.focus({ preventScroll: true });
        }, reduced ? 0 : 720);
      }
    });
    document.addEventListener('keydown', (event) => {
      if (!menu.classList.contains('open')) return;
      if (event.key === 'Escape') closeMenu();
      if (event.key === 'Tab' && menuLinks.length) {
        const first = menuLinks[0];
        const last = menuLinks.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      }
    });
    menuLinks.forEach(link => link.addEventListener('click', () => closeMenu(false)));
  }

  // The scene mask and small parallax shift make each landscape feel like a new chapter.
  const scenes = [...document.querySelectorAll('.scene')];
  if (!reduced && 'IntersectionObserver' in window) {
    const sceneObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('scene-ready');
          sceneObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .22 });
    scenes.forEach(scene => sceneObserver.observe(scene));

    let ticking = false;
    const shiftScenes = () => {
      const height = window.innerHeight || 1;
      scenes.forEach(scene => {
        const rect = scene.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < height) {
          const shift = Math.max(-13, Math.min(13, (height / 2 - (rect.top + rect.height / 2)) * .025));
          scene.style.setProperty('--scene-shift', `${shift}px`);
        }
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { window.requestAnimationFrame(shiftScenes); ticking = true; }
    }, { passive: true });
    shiftScenes();
  }

  // Reveal non-hero photographs when their chapter enters the reading field.
  const reveals = [...document.querySelectorAll('.reveal')];
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: .14 });
    reveals.forEach(el => revealObserver.observe(el));
  }

  // The two room details are independently expandable and can be used without a pointer.
  document.querySelectorAll('[data-gallery]').forEach(button => {
    const panel = document.getElementById(button.dataset.gallery);
    if (!panel) return;
    button.setAttribute('aria-controls', panel.id);
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      button.firstChild.textContent = open ? 'Cerrar detalle ' : 'Ver detalle ';
      button.lastElementChild.textContent = open ? '−' : '＋';
    });
  });

  document.querySelector('[data-top]')?.addEventListener('click', event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });
})();
