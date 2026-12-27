document.documentElement.classList.add("js-ready");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const menu = document.querySelector(".scene-menu");
const menuButton = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const focusableInMenu = () => [...menu.querySelectorAll("a,button")];

function closeMenu(returnFocus = true) {
  if (!menu || !menu.classList.contains("is-open")) return;
  menu.classList.remove("is-open");
  menu.inert = true;
  document.body.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
  if (returnFocus) menuButton.focus();
}

if (menu && menuButton) {
  menuButton.addEventListener("click", () => {
    const opening = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(opening));
    menu.classList.toggle("is-open", opening);
    menu.inert = !opening;
    document.body.classList.toggle("menu-open", opening);
    if (opening) window.setTimeout(() => menuClose.focus(), 120);
    else menuButton.focus();
  });
  menuClose.addEventListener("click", () => closeMenu());
  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
    if (event.key !== "Tab") return;
    const items = focusableInMenu();
    const first = items[0];
    const last = items.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

// The arrival frame contracts with scroll; reduced-motion users keep the still frame.
const scrollFrame = document.querySelector("[data-scroll-frame]");
let scrollQueued = false;
function updateArrivalFrame() {
  if (!scrollFrame || reducedMotion.matches || scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    const rect = scrollFrame.getBoundingClientRect();
    const travel = Math.max(1, rect.height * 1.7);
    const progress = Math.min(1, Math.max(0, -rect.top / travel));
    scrollFrame.style.setProperty(
      "--frame-scale",
      (1 - progress * 0.075).toFixed(3),
    );
    scrollQueued = false;
  });
}
window.addEventListener("scroll", updateArrivalFrame, { passive: true });
window.addEventListener("resize", updateArrivalFrame);
reducedMotion.addEventListener("change", updateArrivalFrame);
updateArrivalFrame();

// Chapter copy enters as its page section reaches the reading position.
const revealTargets = document.querySelectorAll(".chapter-reveal");
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealTargets.forEach((item) => revealObserver.observe(item));
} else revealTargets.forEach((item) => item.classList.add("is-visible"));

// A short color wash carries the eye between locally linked chapters.
document.querySelectorAll('a[href$=".html"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const destination = new URL(link.href, window.location.href);
    if (
      destination.origin !== window.location.origin ||
      destination.pathname === window.location.pathname ||
      reducedMotion.matches ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      link.target
    )
      return;
    event.preventDefault();
    document.querySelector(".page-veil")?.classList.add("leaving");
    window.setTimeout(() => {
      window.location.href = destination.href;
    }, 390);
  });
});

// Room notes expand in place and announce their state through the native button.
document.querySelectorAll(".room-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = button.nextElementSibling;
    const opening = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(opening));
    button.querySelector("span").textContent = opening ? "−" : "＋";
    panel.hidden = !opening;
  });
});

// Native dialog gallery: arrows, Escape, click controls and horizontal touch gestures.
const gallery = document.querySelector(".lightbox");
if (gallery) {
  const image = gallery.querySelector("img");
  const caption = gallery.querySelector("p");
  const items = [...document.querySelectorAll("[data-lightbox]")];
  let activeImage = 0;
  let touchStartX = null;
  function showImage(index) {
    activeImage = (index + items.length) % items.length;
    const selected = items[activeImage];
    image.src = selected.dataset.lightbox;
    image.alt = selected.querySelector("img").alt;
    caption.textContent =
      selected.dataset.caption || selected.querySelector("img").alt;
  }
  items.forEach((item, index) =>
    item.addEventListener("click", () => {
      showImage(index);
      gallery.showModal();
      gallery.querySelector(".lightbox-close").focus();
    }),
  );
  gallery
    .querySelector(".lightbox-close")
    .addEventListener("click", () => gallery.close());
  gallery
    .querySelector(".lightbox-prev")
    .addEventListener("click", () => showImage(activeImage - 1));
  gallery
    .querySelector(".lightbox-next")
    .addEventListener("click", () => showImage(activeImage + 1));
  gallery.addEventListener("click", (event) => {
    if (event.target === gallery) gallery.close();
  });
  gallery.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") showImage(activeImage + 1);
    if (event.key === "ArrowLeft") showImage(activeImage - 1);
  });
  gallery.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0].clientX;
    },
    { passive: true },
  );
  gallery.addEventListener(
    "touchend",
    (event) => {
      if (touchStartX === null) return;
      const delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 45) showImage(activeImage + (delta < 0 ? 1 : -1));
      touchStartX = null;
    },
    { passive: true },
  );
}
