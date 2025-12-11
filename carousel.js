function autoplayCarousel() {
  const carouselEl = document.getElementById("carousel");
  const slideContainerEl = carouselEl.querySelector("#slide-container");
  const slideEl = carouselEl.querySelector(".slide");
  let slideWidth = slideEl.offsetWidth;

  // Botones de flecha  ✅ AQUÍ AGREGAMOS preventDefault
  document
    .querySelector("#back-button")
    .addEventListener("click", (e) => {
      e.preventDefault();          // evita que el <a href="#"> suba la página
      navigate("backward");
    });

  document
    .querySelector("#forward-button")
    .addEventListener("click", (e) => {
      e.preventDefault();          // evita el salto al inicio
      navigate("forward");
    });

  // Indicadores (aquí son las FOTOS con clase slide-indicator)
  document.querySelectorAll(".slide-indicator").forEach((dot, index) => {
    dot.addEventListener("click", () => navigate(index));
    dot.addEventListener("mouseenter", () => clearInterval(autoplay));
  });

  // Teclado
  document.addEventListener("keydown", (e) => {
    if (e.code === "ArrowLeft") {
      clearInterval(autoplay);
      navigate("backward");
    } else if (e.code === "ArrowRight") {
      clearInterval(autoplay);
      navigate("forward");
    }
  });

  // Resize
  window.addEventListener("resize", () => {
    slideWidth = slideEl.offsetWidth;
  });

  // Autoplay
  const autoplay = setInterval(() => navigate("forward"), 20000);
  slideContainerEl.addEventListener("mouseenter", () =>
    clearInterval(autoplay)
  );

  // Cálculo del scroll objetivo
  const getNewScrollPosition = (arg) => {
    const gap = 10;
    const maxScrollLeft = slideContainerEl.scrollWidth - slideWidth;

    if (arg === "forward") {
      const x = slideContainerEl.scrollLeft + slideWidth + gap;
      return x <= maxScrollLeft ? x : 0;
    } else if (arg === "backward") {
      const x = slideContainerEl.scrollLeft - slideWidth - gap;
      return x >= 0 ? x : maxScrollLeft;
    } else if (typeof arg === "number") {
      const x = arg * (slideWidth + gap);
      return x;
    }
  };

  const navigate = (arg) => {
    slideContainerEl.scrollLeft = getNewScrollPosition(arg);
  };

  // Observer para marcar el indicador activo
  const slideObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const slideIndex = entry.target.dataset.slideindex;
          const activo = carouselEl.querySelector(".slide-indicator.active");
          if (activo) {
            activo.classList.remove("active");
          }
          carouselEl
            .querySelectorAll(".slide-indicator")
            [slideIndex].classList.add("active");
        }
      });
    },
    { root: slideContainerEl, threshold: 0.1 }
  );

  document.querySelectorAll(".slide").forEach((slide) => {
    slideObserver.observe(slide);
  });
}

autoplayCarousel();
