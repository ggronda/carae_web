document.documentElement.classList.add('js-ready');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll('.portal, .manifesto-detail, .room-image, .villa-detail, .coast-ledger figure, .next-portal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealTargets.forEach((target) => revealObserver.observe(target));
}

if (document.startViewTransition && !reduceMotion) {
  document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target) return;
      const destination = new URL(link.href, location.href);
      if (destination.origin !== location.origin) return;
      event.preventDefault();
      document.startViewTransition(() => { location.href = destination.href; });
    });
  });
}

const form = document.querySelector('#booking-form');
if (form) {
  const arrival = document.querySelector('#arrival-date');
  const departure = document.querySelector('#departure-date');
  const error = document.querySelector('#form-error');
  const review = document.querySelector('#booking-review');
  const done = document.querySelector('#booking-done');
  const confirm = document.querySelector('#confirm-demo');
  const reviewCopy = document.querySelector('#review-copy');

  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  arrival.min = localToday;
  departure.min = localToday;

  arrival.addEventListener('change', () => {
    departure.min = arrival.value || localToday;
    if (departure.value && departure.value <= arrival.value) departure.value = '';
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    error.hidden = true;
    if (!arrival.value || !departure.value) {
      error.textContent = 'Elige una fecha de llegada y otra de salida para revisar la consulta.';
      error.hidden = false;
      (!arrival.value ? arrival : departure).focus();
      return;
    }
    if (departure.value <= arrival.value) {
      error.textContent = 'La salida debe ser posterior a la llegada.';
      error.hidden = false;
      departure.focus();
      return;
    }
    const guests = document.querySelector('#guest-count').value;
    const format = (value) => new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${value}T12:00:00`));
    reviewCopy.textContent = `Llegada ${format(arrival.value)} · salida ${format(departure.value)} · ${guests} ${guests === '1' ? 'huésped' : 'huéspedes'}. La disponibilidad no se ha consultado.`;
    review.hidden = false;
    done.hidden = true;
    review.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  });

  confirm.addEventListener('click', () => {
    review.hidden = true;
    done.hidden = false;
    done.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    done.querySelector('h2').setAttribute('tabindex', '-1');
    done.querySelector('h2').focus({ preventScroll: true });
  });
}
