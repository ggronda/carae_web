const variantButtons = document.querySelectorAll('[data-set-variant]');
variantButtons.forEach((button) => {
  button.addEventListener('click', () => {
    document.body.dataset.variant = button.dataset.setVariant;
    variantButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  });
});

const roomButtons = [...document.querySelectorAll('.select-room')];
const selectionNote = document.querySelector('.selection-note');
roomButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const alreadySelected = button.getAttribute('aria-pressed') === 'true';
    roomButtons.forEach((item) => {
      item.setAttribute('aria-pressed', 'false');
      item.querySelector('span').textContent = '＋';
    });
    if (alreadySelected) {
      selectionNote.textContent = 'Elige una estancia para marcar tu preferencia.';
      return;
    }
    button.setAttribute('aria-pressed', 'true');
    button.querySelector('span').textContent = '✓';
    selectionNote.textContent = `Preferencia visual: estancia 0${index + 1}. La disponibilidad no está conectada.`;
  });
});
