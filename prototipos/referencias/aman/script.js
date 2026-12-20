const variantButtons = document.querySelectorAll('.variant-button');
const heroVariants = document.querySelectorAll('.hero');
const hint = document.querySelector('.variant-hint');

variantButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.variant;
    variantButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    heroVariants.forEach((hero) => {
      const active = hero.classList.contains(`hero-${selected}`);
      hero.hidden = !active;
    });
    hint.textContent = selected === 'a'
      ? 'A · Fotografía panorámica y bienvenida breve'
      : 'B · Composición editorial con más espacio vacío';
  });
});
