const controls = document.querySelectorAll('.controls button');
const variants = document.querySelector('.variants');

controls.forEach((button) => {
  button.addEventListener('click', () => {
    const view = button.dataset.view;
    controls.forEach((control) => {
      const active = control === button;
      control.classList.toggle('is-active', active);
      control.setAttribute('aria-pressed', String(active));
    });
    variants.classList.toggle('has-focus', view !== 'all');
    document.querySelectorAll('.variant').forEach((variant) => {
      variant.classList.toggle('is-focused', view !== 'all' && variant.dataset.variant === view);
    });
  });
});
