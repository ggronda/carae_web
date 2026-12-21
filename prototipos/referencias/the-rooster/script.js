const choices = [...document.querySelectorAll('.variant-button')];
const compositions = [...document.querySelectorAll('.composition')];
const status = document.querySelector('.variant-status');

const descriptions = {
  a: '01 · El umbral: una imagen, una invitación',
  b: '02 · El recorrido: casa y paisaje en secuencia'
};

choices.forEach((choice) => {
  choice.addEventListener('click', () => {
    const selected = choice.dataset.variant;
    choices.forEach((button) => {
      const active = button === choice;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    compositions.forEach((composition) => {
      composition.hidden = !composition.classList.contains(`composition-${selected}`);
    });
    status.textContent = descriptions[selected];
  });
});

const requested = new URLSearchParams(window.location.search).get('variant');
if (requested === 'b') document.querySelector('[data-variant="b"]').click();
