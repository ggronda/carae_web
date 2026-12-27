(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuButton && nav) {
    const closeMenu = () => { menuButton.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); };
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeMenu(); menuButton.focus(); } });
    document.addEventListener('click', (event) => { if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu(); });
  }

  // Scroll chapters keep the small page marker in sync with the current scene.
  const chapters = [...document.querySelectorAll('[data-chapter]')];
  const marker = document.querySelector('.rail-current');
  const railFill = document.querySelector('.rail-line i');
  if ('IntersectionObserver' in window && chapters.length) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const index = chapters.indexOf(visible.target) + 1;
      if (marker) marker.textContent = String(index).padStart(2, '0');
      if (railFill) railFill.style.height = `${Math.max(20, index / chapters.length * 100)}%`;
    }, { rootMargin: '-28% 0px -48% 0px', threshold: [0, .15, .35, .6] });
    chapters.forEach((chapter) => observer.observe(chapter));
  }

  // Depth shift is intentionally restrained and disabled for reduced motion / touch.
  const depthImages = [...document.querySelectorAll('.depth-image')];
  if (!reduced && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let ticking = false;
    const moveDepth = () => {
      const viewport = window.innerHeight;
      depthImages.forEach((image) => {
        const box = image.getBoundingClientRect();
        if (box.bottom < 0 || box.top > viewport) return;
        const shift = (box.top + box.height / 2 - viewport / 2) * -.035;
        image.style.translate = `0 ${Math.max(-24, Math.min(24, shift)).toFixed(1)}px`;
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(moveDepth); } }, { passive: true });
    moveDepth();
  }

  // Reveal sections on arrival, while leaving all content visible without JS/observer support.
  const revealItems = document.querySelectorAll('.home-intro-copy, .home-pause blockquote, .water-copy, .concept-pair, .concept-end, .villa-garden, .gallery-intro, .room-copy, .terrace-heading, .island-text, .beach-note, .experience-event>div, .contact-panel>div');
  if (!reduced && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    revealItems.forEach((item) => { item.dataset.reveal = ''; revealObserver.observe(item); });
  }

  // Three-scene villa gallery: buttons, arrow keys and horizontal touch gestures.
  const gallery = document.querySelector('[data-gallery]');
  if (gallery) {
    const slides = [...gallery.querySelectorAll('.gallery-slide')];
    const count = gallery.querySelector('.gallery-count');
    let index = 0;
    const show = (next) => {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => { slide.classList.toggle('is-current', i === index); slide.setAttribute('aria-hidden', String(i !== index)); });
      count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    };
    gallery.querySelector('[data-gallery-prev]').addEventListener('click', () => show(index - 1));
    gallery.querySelector('[data-gallery-next]').addEventListener('click', () => show(index + 1));
    gallery.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); show(index + (event.key === 'ArrowRight' ? 1 : -1)); }
    });
    let touchStart = 0;
    gallery.addEventListener('touchstart', (event) => { touchStart = event.changedTouches[0].clientX; }, { passive: true });
    gallery.addEventListener('touchend', (event) => {
      const delta = event.changedTouches[0].clientX - touchStart;
      if (Math.abs(delta) > 48) show(index + (delta < 0 ? 1 : -1));
    }, { passive: true });
    show(0);
  }

  // Details on the two paired bedrooms expand in place and announce state accessibly.
  document.querySelectorAll('.detail-button').forEach((button) => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      const detail = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-expanded', String(!expanded));
      button.firstChild.textContent = expanded ? 'Ver detalle ' : 'Ocultar detalle ';
      button.querySelector('span').textContent = expanded ? '+' : '−';
      detail.hidden = expanded;
    });
  });
})();
