(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu-panel');
  const closeButton = document.querySelector('.menu-close');

  if (toggle && menu && closeButton) {
    const links = [...menu.querySelectorAll('a')];
    const closeMenu = () => {
      toggle.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('menu-open');
      window.setTimeout(() => { menu.hidden = true; }, reduceMotion.matches ? 1 : 760);
      toggle.focus();
    };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      menu.hidden = !open;
      menu.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('menu-open', open);
      if (open) window.setTimeout(() => links[0]?.focus(), reduceMotion.matches ? 1 : 260);
    });
    closeButton.addEventListener('click', closeMenu);
    links.forEach(link => link.addEventListener('click', () => {
      if (link.getAttribute('href') === location.pathname.split('/').pop()) closeMenu();
    }));
    document.addEventListener('keydown', event => {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (event.key === 'Escape') closeMenu();
      if (event.key === 'Tab') {
        const focusable = [closeButton, ...links];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
  }

  const figures = [...document.querySelectorAll('.image-scene')];
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-entered');
        reveal.unobserve(entry.target);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -7% 0px' });
    figures.forEach(figure => reveal.observe(figure));
    const chapters = [...document.querySelectorAll('.chapter')];
    const chapterObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-active');
      });
    }, { threshold: 0.16 });
    chapters.forEach(chapter => chapterObserver.observe(chapter));
  } else {
    figures.forEach(figure => figure.classList.add('is-entered'));
    document.querySelectorAll('.chapter').forEach(chapter => chapter.classList.add('is-active'));
  }

  // La fotografía gana una profundidad leve con el puntero; se apaga en móvil o con movimiento reducido.
  if (!reduceMotion.matches && window.matchMedia('(pointer: fine)').matches) {
    figures.forEach(figure => {
      const image = figure.querySelector('img');
      if (!image) return;
      figure.addEventListener('pointermove', event => {
        const bounds = figure.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        image.style.setProperty('--shift-x', `${(x * -1.15).toFixed(2)}%`);
        image.style.setProperty('--shift-y', `${(y * -1.15).toFixed(2)}%`);
      });
      figure.addEventListener('pointerleave', () => {
        image.style.removeProperty('--shift-x');
        image.style.removeProperty('--shift-y');
      });
    });
  }

  // Galería modal: imagen completa, anterior/siguiente y cierre con Escape o clic exterior.
  const gallery = [...document.querySelectorAll('.room .image-scene')];
  if (gallery.length) {
    const dialog = document.createElement('dialog');
    dialog.className = 'image-viewer';
    dialog.setAttribute('aria-label', 'Galería de las habitaciones');
    dialog.innerHTML = '<div class="viewer-bar"><span class="viewer-count"></span><button type="button" class="viewer-close" aria-label="Cerrar imagen">Cerrar <b>×</b></button></div><img class="viewer-image" alt=""><div class="viewer-bottom"><button type="button" class="viewer-previous" aria-label="Imagen anterior">←</button><p class="viewer-caption"></p><button type="button" class="viewer-next" aria-label="Imagen siguiente">→</button></div>';
    document.body.append(dialog);
    const viewerImage = dialog.querySelector('.viewer-image');
    const viewerCaption = dialog.querySelector('.viewer-caption');
    const viewerCount = dialog.querySelector('.viewer-count');
    let activeIndex = 0;
    const show = index => {
      activeIndex = (index + gallery.length) % gallery.length;
      const figure = gallery[activeIndex];
      const img = figure.querySelector('img');
      viewerImage.src = img.currentSrc || img.src;
      viewerImage.alt = img.alt;
      viewerCaption.textContent = figure.querySelector('figcaption')?.textContent.trim() || img.alt;
      viewerCount.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')}`;
    };
    const open = index => { show(index); dialog.showModal(); };
    gallery.forEach((figure, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'view-photo';
      button.setAttribute('aria-label', `Abrir imagen: ${figure.querySelector('img').alt}`);
      button.textContent = 'Ampliar ↗';
      figure.append(button);
      button.addEventListener('click', () => open(index));
    });
    dialog.querySelector('.viewer-close').addEventListener('click', () => dialog.close());
    dialog.querySelector('.viewer-previous').addEventListener('click', () => show(activeIndex - 1));
    dialog.querySelector('.viewer-next').addEventListener('click', () => show(activeIndex + 1));
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') show(activeIndex - 1);
      if (event.key === 'ArrowRight') show(activeIndex + 1);
    });
  }
})();
