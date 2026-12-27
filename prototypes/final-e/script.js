const chapters = [...document.querySelectorAll(".chapter[data-moment]")];
const chapterLinks = [...document.querySelectorAll(".time-nav ol a")];
const progressFill = document.querySelector(".time-progress span");
const bodyMomentClasses = ["moment-arrival", "moment-morning", "moment-table", "moment-afternoon", "moment-night"];

const setCurrentMoment = (chapter) => {
  const index = chapters.indexOf(chapter);
  if (index < 0) return;
  document.body.classList.remove(...bodyMomentClasses);
  document.body.classList.add(bodyMomentClasses[index]);
  chapterLinks.forEach((link, linkIndex) => {
    if (linkIndex === index) link.setAttribute("aria-current", "step");
    else link.removeAttribute("aria-current");
  });
  progressFill.style.width = `${((index + 1) / chapters.length) * 100}%`;
};

if ("IntersectionObserver" in window) {
  const momentObserver = new IntersectionObserver((entries) => {
    const mostVisible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (mostVisible) setCurrentMoment(mostVisible.target);
  }, { rootMargin: "-18% 0px -38% 0px", threshold: [0.12, 0.3, 0.55, 0.75] });
  chapters.forEach((chapter) => momentObserver.observe(chapter));
}

chapterLinks.forEach((link, index) => {
  link.addEventListener("click", () => setCurrentMoment(chapters[index]));
});

const form = document.querySelector("#stay-form");
const arrivalInput = document.querySelector("#arrival-date");
const departureInput = document.querySelector("#departure-date");
const guestsInput = document.querySelector("#guests");
const formError = document.querySelector("#form-error");
const review = document.querySelector("#plan-review");
const summary = document.querySelector("#review-summary");
const confirmation = document.querySelector("#confirmation-message");

const dateOnly = (value) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const addDays = (date, amount) => {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
};

const inputDateValue = (date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

const today = new Date();
today.setHours(0, 0, 0, 0);
arrivalInput.min = inputDateValue(today);
departureInput.min = inputDateValue(addDays(today, 1));

arrivalInput.addEventListener("change", () => {
  if (!arrivalInput.value) return;
  const nextDay = inputDateValue(addDays(dateOnly(arrivalInput.value), 1));
  departureInput.min = nextDay;
  if (departureInput.value && departureInput.value < nextDay) departureInput.value = nextDay;
  formError.hidden = true;
});

departureInput.addEventListener("change", () => { formError.hidden = true; });

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const arrival = arrivalInput.value;
  const departure = departureInput.value;
  if (!arrival || !departure) {
    formError.textContent = "Elige una fecha de llegada y otra de salida para revisar tu plan.";
    formError.hidden = false;
    (!arrival ? arrivalInput : departureInput).focus();
    return;
  }
  if (dateOnly(departure) <= dateOnly(arrival)) {
    formError.textContent = "La salida debe ser posterior a la llegada.";
    formError.hidden = false;
    departureInput.focus();
    return;
  }
  const guestCount = Number(guestsInput.value);
  if (!Number.isInteger(guestCount) || guestCount < 1) {
    formError.textContent = "Indica al menos una persona para revisar el plan.";
    formError.hidden = false;
    guestsInput.focus();
    return;
  }

  const formatter = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric" });
  const arrivalText = formatter.format(dateOnly(arrival));
  const departureText = formatter.format(dateOnly(departure));
  const nights = Math.round((dateOnly(departure) - dateOnly(arrival)) / 86400000);
  summary.textContent = `${arrivalText} — ${departureText} · ${nights} ${nights === 1 ? "noche" : "noches"} · ${guestCount} ${guestCount === 1 ? "huésped" : "huéspedes"}.`;
  formError.hidden = true;
  confirmation.hidden = true;
  review.hidden = false;
  document.querySelector("#review-title").textContent = "Tu plan está listo para revisar.";
  document.querySelector("#confirm-demo").focus();
});

document.querySelector("#confirm-demo").addEventListener("click", () => {
  document.querySelector("#review-title").textContent = "Consulta de prueba confirmada.";
  confirmation.textContent = "El resumen se ha guardado solo en esta página. No se ha enviado ninguna solicitud.";
  confirmation.hidden = false;
  document.querySelector("#edit-plan").focus();
});

document.querySelector("#edit-plan").addEventListener("click", () => {
  review.hidden = true;
  confirmation.hidden = true;
  arrivalInput.focus();
});
