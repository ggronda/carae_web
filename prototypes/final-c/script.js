const chapterLinks = [...document.querySelectorAll('[data-nav]')];
const chapters = [...document.querySelectorAll('.chapter[id]')];

if ('IntersectionObserver' in window) {
  const chapterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const current = entry.target.id;
      chapterLinks.forEach((link) => {
        const active = link.dataset.nav === current;
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      if (current === 'territorio') entry.target.classList.add('is-seen');
    });
  }, { rootMargin: '-34% 0px -48% 0px', threshold: 0 });
  chapters.forEach((chapter) => chapterObserver.observe(chapter));
}

const placeButtons = [...document.querySelectorAll('[data-place-button]')];
const placeDots = [...document.querySelectorAll('.place-dot')];
placeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const place = button.dataset.placeButton;
    placeButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    placeDots.forEach((dot) => dot.classList.toggle('current', dot.dataset.place === place));
  });
});

const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];
function selectTab(tab, moveFocus = false) {
  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  panels.forEach((panel) => { panel.hidden = panel.id !== tab.getAttribute('aria-controls'); });
  if (moveFocus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    selectTab(tabs[nextIndex], true);
  });
});

const form = document.querySelector('#inquiry-form');
const error = document.querySelector('#form-error');
const confirmation = document.querySelector('#confirmation');
const summary = document.querySelector('#summary-text');
const formatDate = (value) => new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${value}T12:00:00Z`));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const arrival = document.querySelector('#arrival').value;
  const departure = document.querySelector('#departure').value;
  const email = document.querySelector('#email');
  error.hidden = true;
  error.textContent = '';
  if (!arrival || !departure || !email.value.trim()) {
    error.textContent = 'Completa las fechas y el correo para preparar el resumen.';
    error.hidden = false;
    (!arrival ? document.querySelector('#arrival') : !departure ? document.querySelector('#departure') : email).focus();
    return;
  }
  if (new Date(`${departure}T00:00:00`) <= new Date(`${arrival}T00:00:00`)) {
    error.textContent = 'La salida debe ser posterior a la entrada.';
    error.hidden = false;
    document.querySelector('#departure').focus();
    return;
  }
  if (!email.checkValidity()) {
    error.textContent = 'Escribe un correo electrónico con un formato válido.';
    error.hidden = false;
    email.focus();
    return;
  }
  const guests = document.querySelector('#guests').value;
  const guestText = guests === '1' ? '1 persona' : `${guests} personas`;
  const note = document.querySelector('#message')?.value?.trim();
  summary.textContent = `${formatDate(arrival)} – ${formatDate(departure)} · ${guestText} · respuesta a ${email.value.trim()}${note ? ` · nota: ${note}` : ''}. Esta demostración no consulta disponibilidad y no ha enviado la información.`;
  form.hidden = true;
  confirmation.hidden = false;
  confirmation.querySelector('h3').focus?.();
});

document.querySelector('#edit-inquiry').addEventListener('click', () => {
  confirmation.hidden = true;
  form.hidden = false;
  document.querySelector('#arrival').focus();
});

const confirmationHeading = confirmation.querySelector('h3');
confirmationHeading.tabIndex = -1;
