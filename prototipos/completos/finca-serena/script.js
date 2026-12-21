(() => {
  const body = document.body;
  const menu = document.querySelector('.site-menu');
  const toggle = document.querySelector('.menu-toggle');
  const close = document.querySelector('.menu-close');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setMenu(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle('is-open', open);
    menu.inert = !open;
    toggle.setAttribute('aria-expanded', String(open));
    body.classList.toggle('menu-open', open);
    [...body.children].filter(element => element !== menu).forEach(element => { element.inert = open; });
    if (open) close?.focus({ preventScroll: true });
    else toggle.focus({ preventScroll: true });
  }
  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  close?.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', event => {
    if (toggle?.getAttribute('aria-expanded') !== 'true') return;
    if (event.key === 'Escape') { setMenu(false); return; }
    if (event.key === 'Tab' && menu) {
      const focusable = [...menu.querySelectorAll('a[href], button:not([disabled])')];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));

  const meter = document.querySelector('.scroll-meter span');
  let ticking = false;
  function paintScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (meter) meter.style.height = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    if (!reduceMotion) {
      document.querySelectorAll('.drift').forEach(frame => {
        const rect = frame.getBoundingClientRect();
        const visible = rect.bottom > 0 && rect.top < window.innerHeight;
        frame.classList.toggle('is-drifting', visible && rect.top < window.innerHeight * .42);
      });
    }
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { window.requestAnimationFrame(paintScroll); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', paintScroll, { passive: true });
  paintScroll();

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -7% 0px' });
    document.querySelectorAll('[data-scene]').forEach(scene => observer.observe(scene));
  } else {
    document.querySelectorAll('[data-scene]').forEach(scene => scene.classList.add('is-visible'));
  }
  requestAnimationFrame(() => body.classList.add('is-ready'));

  const sceneSwitch = document.querySelector('.scene-switch');
  if (sceneSwitch) {
    const heroImage = sceneSwitch.closest('figure')?.querySelector('img');
    const caption = sceneSwitch.closest('figure')?.querySelector('.hero-caption');
    const marker = sceneSwitch.closest('figure')?.querySelector('.hero-marker');
    const scenes = {
      garden: { src: '../../../assets/jardin_suculentas_atardecer.jpg', alt: 'Jardín de suculentas y fachada bañados por la luz cálida del atardecer', caption: 'El jardín, al final de la tarde', marker: '01 — Luz baja' },
      sea: { src: '../../../assets/vistas_de_dia_balcon.jpg', alt: 'Vista del mar desde el balcón entre vegetación mediterránea', caption: 'El horizonte, a plena luz', marker: '02 — Mañana abierta' }
    };
    sceneSwitch.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
      const choice = scenes[button.dataset.sceneChoice];
      if (!choice || !heroImage) return;
      sceneSwitch.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      heroImage.style.opacity = '0.35';
      const next = new Image();
      next.onload = () => {
        heroImage.src = choice.src;
        heroImage.alt = choice.alt;
        if (caption) caption.textContent = choice.caption;
        if (marker) marker.textContent = choice.marker;
        requestAnimationFrame(() => { heroImage.style.opacity = ''; });
      };
      next.src = choice.src;
    }));
  }

  const dialog = document.querySelector('.gallery-dialog');
  if (!dialog) return;
  const items = [
    { src: '../../../assets/foto_interior_habitacion_con_vistas_a_exterior.jpg', alt: 'Dormitorio visto a través del cristal hacia la terraza y el mar', caption: '01 — De la habitación a la terraza' },
    { src: '../../../assets/foto_interior_habitacion.jpg', alt: 'Dormitorio con escritorio de madera y baño acristalado', caption: '02 — Madera y luz natural' },
    { src: '../../../assets/foto_ducha_habitacion.jpg', alt: 'Ducha revestida en piedra clara y lavabo de formas suaves', caption: '03 — Piedra y agua' },
    { src: '../../../assets/vistas_desde_habitacion.jpg', alt: 'Terraza amueblada y mar vistos desde una habitación', caption: '04 — El mar desde la terraza' }
  ];
  let index = 0;
  const image = dialog.querySelector('.gallery-image');
  const caption = dialog.querySelector('.gallery-caption');
  const count = dialog.querySelector('.gallery-count');
  function show(next) {
    index = (next + items.length) % items.length;
    const item = items[index];
    image.src = item.src;
    image.alt = item.alt;
    caption.textContent = item.caption;
    count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  }
  document.querySelectorAll('[data-gallery-open]').forEach(button => button.addEventListener('click', () => {
    show(Number(button.dataset.galleryOpen) || 0);
    dialog.showModal();
    dialog.querySelector('.gallery-close').focus();
  }));
  dialog.querySelector('.gallery-prev').addEventListener('click', () => show(index - 1));
  dialog.querySelector('.gallery-next').addEventListener('click', () => show(index + 1));
  dialog.querySelector('.gallery-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
  });
  let touchStartX = 0;
  dialog.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
  dialog.addEventListener('touchend', event => {
    const delta = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 48) show(index + (delta < 0 ? 1 : -1));
  }, { passive: true });
})();
