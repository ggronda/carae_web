document.documentElement.classList.add('has-js');
const toggle = document.querySelector('.nav-toggle');
const mobileNav = document.querySelector('.mobile-nav');
if (toggle && mobileNav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    mobileNav.hidden = open;
    toggle.textContent = open ? 'Menú' : 'Cerrar';
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      mobileNav.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menú';
      toggle.focus();
    }
  });
}

const revealItems = [...document.querySelectorAll('[data-reveal]')];
const revealInReadingPath = () => {
  const activationLine = window.innerHeight * 1.08;
  revealItems.forEach((item) => {
    if (item.getBoundingClientRect().top <= activationLine) item.classList.add('is-visible');
  });
};
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', revealInReadingPath, { passive: true });
  window.addEventListener('resize', revealInReadingPath, { passive: true });
  revealInReadingPath();
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px 100px 0px' });
    revealItems.filter((item) => !item.classList.contains('is-visible')).forEach((item) => revealObserver.observe(item));
  }
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const stayForm = document.querySelector('#stay-form');
if (stayForm) {
  const arrival = document.querySelector('#arrive');
  const departure = document.querySelector('#depart');
  const result = document.querySelector('#form-result');
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  arrival.min = localToday;
  departure.min = localToday;
  arrival.addEventListener('change', () => {
    departure.min = arrival.value || localToday;
    if (departure.value && departure.value <= arrival.value) departure.value = '';
  });
  stayForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!stayForm.reportValidity()) return;
    if (departure.value <= arrival.value) {
      departure.setCustomValidity('La salida debe ser posterior a la llegada.');
      departure.reportValidity();
      departure.addEventListener('input', () => departure.setCustomValidity(''), { once: true });
      return;
    }
    const people = document.querySelector('#guests').selectedOptions[0].textContent;
    const note = document.querySelector('#note').value.trim();
    const dateFormat = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    result.textContent = `Consulta preparada para ${dateFormat.format(new Date(`${arrival.value}T12:00:00`))} – ${dateFormat.format(new Date(`${departure.value}T12:00:00`))}, ${people}.${note ? ' Tu nota está incluida en esta demostración.' : ''} No se ha enviado nada.`;
  });
}
