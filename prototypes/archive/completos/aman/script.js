(() => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu-panel");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (toggle && menu) {
    const close = () => {
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-hidden", "true");
      toggle.focus();
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      if (open) menu.querySelector("a")?.focus();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("menu-open"))
        close();
    });
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        document.body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
        menu.setAttribute("aria-hidden", "true");
      }
    });
  }
  const reveals = [...document.querySelectorAll(".reveal")];
  if ("IntersectionObserver" in window && !reduced) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );
    reveals.forEach((el) => observer.observe(el));
  } else reveals.forEach((el) => el.classList.add("is-visible"));
  const hero = document.querySelector(".hero-image");
  if (hero && !reduced && matchMedia("(pointer:fine)").matches) {
    let queued = false;
    addEventListener(
      "scroll",
      () => {
        if (!queued) {
          requestAnimationFrame(() => {
            hero.style.transform = `translate3d(0,${Math.min(scrollY * 0.055, 48)}px,0) scale(1.03)`;
            queued = false;
          });
          queued = true;
        }
      },
      { passive: true },
    );
  }
  const sets = {
    "room-one": [
      [
        "../../../assets/foto_interior_habitacion.jpg",
        "Habitación con cama, escritorio de madera y baño acristalado",
      ],
      [
        "../../../assets/vistas_desde_habitacion.jpg",
        "Terraza amueblada y mar vistos desde una habitación",
      ],
      [
        "../../../assets/foto_ducha_habitacion.jpg",
        "Lavabo y ducha de piedra clara con espejo ovalado",
      ],
    ],
    "room-two": [
      [
        "../../../assets/foto_interior_habitacion_con_vistas_a_exterior.jpg",
        "Dormitorio visto a través de una mampara, con terraza y mar al fondo",
      ],
      [
        "../../../assets/vistas_desde_habitacion.jpg",
        "Terraza amueblada y mar vistos desde una habitación",
      ],
      [
        "../../../assets/foto_ducha_habitacion.jpg",
        "Lavabo y ducha de piedra clara con espejo ovalado",
      ],
    ],
  };
  document.querySelectorAll("[data-gallery]").forEach((button) => {
    let index = 0;
    const frames = sets[button.dataset.gallery];
    const image = button.querySelector("img");
    button.addEventListener("click", () => {
      index = (index + 1) % frames.length;
      image.style.opacity = ".15";
      setTimeout(
        () => {
          image.src = frames[index][0];
          image.alt = frames[index][1];
          image.onload = () => {
            image.style.opacity = "1";
          };
        },
        reduced ? 0 : 150,
      );
    });
  });
})();
