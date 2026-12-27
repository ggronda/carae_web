(() => {
  const menu = document.querySelector("#menu");
  const menuTrigger = document.querySelector(".menu-trigger");
  const menuClose = document.querySelector(".menu-close");
  const menuLinks = [...document.querySelectorAll(".menu-links a")];
  const booking = document.querySelector("#booking");
  const bookingOpeners = [...document.querySelectorAll(".booking-open")];
  const bookingClose = document.querySelector(".booking-close");
  const bookingForm = document.querySelector("#booking-form");
  const bookingSteps = [...document.querySelectorAll(".booking-step")];
  const nextButton = document.querySelector(".booking-step[data-step='1'] .booking-next");
  const previousButton = document.querySelector(".booking-back");
  const doneButton = document.querySelector(".booking-done");
  const error = document.querySelector("#date-error");
  const checkin = bookingForm.elements.checkin;
  const checkout = bookingForm.elements.checkout;
  const guests = bookingForm.elements.guests;
  const summary = document.querySelector(".booking-summary");
  const stepLabel = document.querySelector("#booking-step-label");
  const meter = document.querySelector(".motion-meter span");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const closeMenu = () => {
    if (menu.open) menu.close();
    menuTrigger.setAttribute("aria-expanded", "false");
    menuTrigger.focus();
  };

  menuTrigger.addEventListener("click", () => {
    menu.showModal();
    menuTrigger.setAttribute("aria-expanded", "true");
    menuClose.focus();
  });
  menuClose.addEventListener("click", closeMenu);
  menu.addEventListener("click", (event) => {
    if (event.target === menu) closeMenu();
  });
  menuLinks.forEach((link) => link.addEventListener("click", () => {
    menu.close();
    menuTrigger.setAttribute("aria-expanded", "false");
  }));
  menu.addEventListener("close", () => menuTrigger.setAttribute("aria-expanded", "false"));

  const showBookingStep = (step) => {
    bookingSteps.forEach((panel) => {
      const active = Number(panel.dataset.step) === step;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    stepLabel.textContent = step === 1 ? "Paso 1 de 2 · Fechas" : step === 2 ? "Paso 2 de 2 · Resumen" : "Consulta de demostración";
    document.querySelector(".booking-content h2").textContent = step === 1
      ? "Empecemos por el calendario."
      : step === 2
        ? "Así quedaría la consulta."
        : "Consulta preparada.";
    if (step === 2) previousButton.focus();
    if (step === 3) doneButton.focus();
  };

  bookingOpeners.forEach((button) => button.addEventListener("click", () => {
    booking.showModal();
    showBookingStep(1);
    checkin.focus({ preventScroll: true });
  }));
  bookingClose.addEventListener("click", () => booking.close());
  booking.addEventListener("click", (event) => {
    if (event.target === booking) booking.close();
  });
  booking.addEventListener("close", () => {
    const activeOpener = bookingOpeners.find((button) => button.dataset.lastOpened === "true") || bookingOpeners[0];
    bookingOpeners.forEach((button) => delete button.dataset.lastOpened);
    activeOpener?.focus();
  });
  bookingOpeners.forEach((button) => button.addEventListener("click", () => {
    bookingOpeners.forEach((other) => delete other.dataset.lastOpened);
    button.dataset.lastOpened = "true";
  }));
  document.querySelector(".booking-cancel").addEventListener("click", () => booking.close());

  const today = new Date();
  const todayLocal = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  checkin.min = todayLocal;
  checkout.min = todayLocal;
  checkin.addEventListener("change", () => {
    checkout.min = checkin.value || todayLocal;
    if (checkout.value && checkout.value <= checkin.value) checkout.value = "";
    error.textContent = "";
  });
  checkout.addEventListener("change", () => { error.textContent = ""; });
  guests.addEventListener("input", () => { error.textContent = ""; });

  const formattedDate = (value) => new Intl.DateTimeFormat("es-ES", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${value}T12:00:00Z`));

  nextButton.addEventListener("click", () => {
    const guestCount = Number(guests.value);
    if (!checkin.value || !checkout.value || checkout.value <= checkin.value || !Number.isInteger(guestCount) || guestCount < 1) {
      error.textContent = !checkin.value || !checkout.value || checkout.value <= checkin.value
        ? "Indica una entrada y una salida posterior para revisar la consulta."
        : "Indica al menos una persona para revisar la consulta.";
      const fieldToFix = !checkin.value ? checkin : checkout.value <= checkin.value ? checkout : guests;
      fieldToFix.focus();
      return;
    }
    summary.innerHTML = `<strong>${formattedDate(checkin.value)} <span aria-hidden="true">—</span> ${formattedDate(checkout.value)}</strong><p>${guestCount} ${guestCount === 1 ? "persona" : "personas"}. Datos de ejemplo, sin consulta de disponibilidad ni precio.</p>`;
    showBookingStep(2);
  });
  previousButton.addEventListener("click", () => showBookingStep(1));
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    showBookingStep(3);
  });
  doneButton.addEventListener("click", () => booking.close());

  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    document.documentElement.classList.add("motion-active");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal-copy, .curtain-reveal").forEach((item) => revealObserver.observe(item));

    const sceneObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("in-view", entry.isIntersecting));
    }, { threshold: 0.28 });
    document.querySelectorAll(".villa-scene").forEach((scene) => sceneObserver.observe(scene));

    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        meter.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
        ticking = false;
      });
    }, { passive: true });
  } else {
    document.querySelectorAll(".reveal-copy, .curtain-reveal").forEach((item) => item.classList.add("is-visible"));
    meter.style.transform = "scaleX(0)";
  }
})();
