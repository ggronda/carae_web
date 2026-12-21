const hero = document.querySelector('[data-hero]');
const heroImage = hero.querySelector('.hero-image');
const heroCaption = hero.querySelector('[data-hero-caption]');
const choices = [...document.querySelectorAll('[data-variant]')];
const status = document.querySelector('.switch-status');

const descriptions = {
  umbral: {
    status: 'Variante A · El paisaje aparece dentro de un marco amplio.',
    src: '../../../assets/vistas_de_dia_balcon.jpg',
    alt: 'El mar y la costa vistos desde un balcón de Carae',
    caption: 'A · El paisaje aparece enmarcado'
  },
  interior: {
    status: 'Variante B · La habitación ocupa el primer plano y acerca la casa.',
    src: '../../../assets/foto_interior_habitacion.jpg',
    alt: 'Habitación de Carae con cama y vistas hacia el mar',
    caption: 'B · La habitación ocupa el primer plano'
  }
};

choices.forEach((choice) => {
  choice.addEventListener('click', () => {
    const variant = choice.dataset.variant;
    const description = descriptions[variant];
    hero.className = `hero hero-${variant}`;
    heroImage.src = description.src;
    heroImage.alt = description.alt;
    heroCaption.textContent = description.caption;
    choices.forEach((button) => {
      const selected = button === choice;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    status.textContent = description.status;
  });
});
