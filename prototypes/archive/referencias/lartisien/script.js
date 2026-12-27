const variantButtons = [...document.querySelectorAll(".variant-button")];
const variantStatus = document.querySelector(".variant-status");

const variantDescriptions = {
  pausa: "A · La arquitectura abre el recorrido; los detalles llegan después.",
  cortes: "B · Los planos se acercan y encadenan con un ritmo más breve."
};

variantButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const variant = button.dataset.variant;
    document.body.dataset.variant = variant;
    variantButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    variantStatus.textContent = variantDescriptions[variant];
  });
});
