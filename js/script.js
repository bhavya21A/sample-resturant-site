const header = document.getElementById("header");
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelectorAll(".nav-link");
const revealElements = document.querySelectorAll(".reveal");
const flipCards = document.querySelectorAll(".flip-card");
const ribbonCard = document.querySelector(".scroll-reveal-card");

/* =========================
   MOBILE MENU TOGGLE
========================= */
if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("show");

    const icon = navToggle.querySelector("i");

    if (icon) {
      if (nav.classList.contains("show")) {
        icon.classList.remove("ri-menu-line");
        icon.classList.add("ri-close-line");
      } else {
        icon.classList.remove("ri-close-line");
        icon.classList.add("ri-menu-line");
      }
    }
  });
}

/* =========================
   CLOSE MENU ON LINK CLICK
========================= */
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (nav && nav.classList.contains("show")) {
      nav.classList.remove("show");

      const icon = navToggle.querySelector("i");
      if (icon) {
        icon.classList.remove("ri-close-line");
        icon.classList.add("ri-menu-line");
      }
    }
  });
});

/* =========================
   HEADER SCROLL EFFECT
========================= */
function handleScrollHeader() {
  if (!header) return;

  if (window.scrollY > 40) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}

/* =========================
   RIBBON REVEAL ON SCROLL
========================= */
function handleRibbonReveal() {
  if (!ribbonCard) return;

  if (window.scrollY > 80) {
    ribbonCard.classList.add("show-ribbon");
  } else {
    ribbonCard.classList.remove("show-ribbon");
  }
}

/* =========================
   MAKE REVEAL ELEMENTS VISIBLE
========================= */
function showRevealElements() {
  revealElements.forEach((element) => {
    element.classList.add("active");
  });
}

/* =========================
   MOBILE / TAP FLIP CARDS
========================= */
function setupFlipCards() {
  if (!flipCards.length) return;

  flipCards.forEach((card) => {
    card.addEventListener("click", (event) => {
      const isMobile = window.innerWidth <= 900;
      if (!isMobile) return;

      event.stopPropagation();

      const alreadyFlipped = card.classList.contains("is-flipped");

      flipCards.forEach((item) => item.classList.remove("is-flipped"));

      if (!alreadyFlipped) {
        card.classList.add("is-flipped");
      }
    });
  });

  document.addEventListener("click", (event) => {
    const isMobile = window.innerWidth <= 900;
    if (!isMobile) return;

    const clickedInsideCard = [...flipCards].some((card) =>
      card.contains(event.target)
    );

    if (!clickedInsideCard) {
      flipCards.forEach((card) => card.classList.remove("is-flipped"));
    }
  });
}

/* =========================
   SWIPER HOMEPAGE CAROUSEL
========================= */
function setupSignatureSwiper() {
  const swiperElement = document.querySelector(".signature-swiper");

  if (!swiperElement) return;
  if (typeof Swiper === "undefined") return;

  new Swiper(".signature-swiper", {
    loop: false,
    speed: 900,
    spaceBetween: 24,
    grabCursor: true,
    centeredSlides: true,
    autoplay: {
      delay: 3200,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".signature-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".signature-next",
      prevEl: ".signature-prev",
    },
    effect: "coverflow",
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 140,
      modifier: 1.4,
      slideShadows: false,
      scale: 0.92,
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        centeredSlides: false,
        effect: "slide",
      },
      901: {
        slidesPerView: 1.15,
        centeredSlides: true,
        effect: "coverflow",
      },
    },
  });
}

/* =========================
   LOCATION EXPERIENCE MAP
========================= */
function setupLocationExperienceMap() {
  const locationCard = document.getElementById("locationExperienceCard");
  const locationToggle = document.getElementById("locationExperienceToggle");
  const locationMap = document.getElementById("locationExperienceMap");

  if (!locationCard || !locationToggle || !locationMap) return;

  locationToggle.addEventListener("click", () => {
    const isOpen = locationCard.classList.toggle("is-open");
    locationToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");

    if (isOpen) {
      locationMap.style.maxHeight = locationMap.scrollHeight + "px";
    } else {
      locationMap.style.maxHeight = "0px";
    }
  });

  window.addEventListener("resize", () => {
    if (locationCard.classList.contains("is-open")) {
      locationMap.style.maxHeight = locationMap.scrollHeight + "px";
    }
  });
}

/* =========================
   EVENTS
========================= */
window.addEventListener("scroll", () => {
  handleScrollHeader();
  handleRibbonReveal();
});

window.addEventListener("load", () => {
  handleScrollHeader();
  showRevealElements();
  setupFlipCards();
  setupSignatureSwiper();
  handleRibbonReveal();
  setupLocationExperienceMap();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    flipCards.forEach((card) => card.classList.remove("is-flipped"));
  }
});