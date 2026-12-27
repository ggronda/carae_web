(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu-panel');
  if (toggle && menu) {
    menu.inert = true;
    const closeMenu = () => {
      toggle.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
      menu.inert = true;
      document.body.classList.remove('menu-open');
    };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      menu.inert = !open;
      document.body.classList.toggle('menu-open', open);
      if (open) window.setTimeout(() => menu.querySelector('a')?.focus(), 50);
    });
    menu.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu(); toggle.focus();
      } else if (event.key === 'Tab' && toggle.getAttribute('aria-expanded') === 'true') {
        const links = [...menu.querySelectorAll('a[href]')];
        const first = links[0];
        const last = links[links.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === toggle)) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === toggle) { event.preventDefault(); first.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
  }

  const revealItems = document.querySelectorAll('figure, .concept-reading, .villa-label, .days-feature-copy, .days-events > div, .contact-location > div');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => { item.classList.add('reveal'); observer.observe(item); });
  }

  const opening = document.querySelector('.opening-image img');
  if (opening && !reduceMotion && matchMedia('(pointer: fine)').matches) {
    const setDepth = () => {
      const rect = opening.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      opening.style.setProperty('--depth', `${Math.max(-10, Math.min(10, (progress - .5) * -13))}px`);
    };
    window.addEventListener('scroll', setDepth, { passive: true });
    setDepth();
  }

  const galleries = [
    [
      ['../../../assets/foto_interior_habitacion.jpg', 'Dormitorio luminoso con cama, escritorio de madera y baño acristalado'],
      ['../../../assets/vistas_desde_habitacion.jpg', 'Terraza amueblada y mar vistos desde la primera habitación'],
      ['../../../assets/foto_ducha_habitacion.jpg', 'Ducha de piedra clara y lavabo de la habitación']
    ],
    [
      ['../../../assets/foto_interior_habitacion_con_vistas_a_exterior.jpg', 'Habitación enmarcada por una mampara con terraza y paisaje al fondo'],
      ['../../../assets/vistas_foto_importante.jpg', 'Terraza con sillones orientados hacia la costa'],
      ['../../../assets/foto_ducha_habitacion.jpg', 'Acabado de piedra clara del baño de la habitación']
    ]
  ];
  document.querySelectorAll('[data-gallery]').forEach((controls, index) => {
    const card = controls.closest('.room-card');
    const image = card?.querySelector('.room-card-image img');
    const count = controls.querySelector('span');
    if (!image || !galleries[index]) return;
    let active = 0;
    const show = direction => {
      active = (active + direction + galleries[index].length) % galleries[index].length;
      image.classList.add('is-changing');
      window.setTimeout(() => {
        image.src = galleries[index][active][0];
        image.alt = galleries[index][active][1];
        count.innerHTML = `${String(active + 1).padStart(2, '0')} <i>/</i> 03`;
        image.classList.remove('is-changing');
      }, reduceMotion ? 0 : 160);
    };
    controls.querySelector('[data-prev]').addEventListener('click', () => show(-1));
    controls.querySelector('[data-next]').addEventListener('click', () => show(1));
    card.addEventListener('keydown', event => {
      if (event.altKey && event.key === 'ArrowRight') { event.preventDefault(); show(1); }
      if (event.altKey && event.key === 'ArrowLeft') { event.preventDefault(); show(-1); }
    });
  });

  document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reduceMotion || !document.startViewTransition) return;
      const destination = new URL(link.href, location.href);
      if (destination.origin !== location.origin) return;
      event.preventDefault();
      document.startViewTransition(() => { location.href = destination.href; });
    });
  });
})();
