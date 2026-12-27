const page = document.body;
const video = document.querySelector(".landscape-video");
const frame = document.querySelector(".landscape");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setVariant(variant) {
  page.dataset.variant = variant;
  video.setAttribute("aria-hidden", String(variant !== "movimiento"));
  document.querySelector(".landscape-image").setAttribute("aria-hidden", String(variant === "movimiento"));
  if (variant === "movimiento" && !reducedMotion.matches) {
    video.play().catch(() => {});
  } else {
    video.pause();
  }
}

document.querySelectorAll('input[name="variant"]').forEach((input) => {
  input.addEventListener("change", (event) => setVariant(event.target.value));
});

function updateFrame() {
  const bounds = document.querySelector(".journey").getBoundingClientRect();
  const progress = Math.min(1, Math.max(0, -bounds.top / (bounds.height - window.innerHeight)));
  frame.style.setProperty("--frame-scale", (1 - progress * 0.13).toFixed(3));
}

window.addEventListener("scroll", updateFrame, { passive: true });
window.addEventListener("resize", updateFrame);
reducedMotion.addEventListener("change", () => setVariant(page.dataset.variant));
setVariant("movimiento");
updateFrame();
