/* VOLT MARKET — landing page functions. */
/* -------------------- LANDING PAGE -------------------- */

function setupHomePage() {
  renderProducts("featured-grid", products.slice(0, 4));
}

/* -------------------- LANDING PAGE HERO -------------------- */

function setupHero() {
  var image = getElement("hero-feature-image");
  var caption = getElement("hero-feature-caption");
  var controls = selectAll("[data-hero-slide]");

  if (!image || !caption || controls.length === 0) {
    return;
  }

  var slides = [
    {
      image: "assets/images/audio/studio-headphones.avif",
      alt: "Studio Wireless Headphones",
      caption: "STUDIO WIRELESS / ₦189,000"
    },
    {
      image: "assets/images/smartphones/nova-smartphone.avif",
      alt: "Nova Pro Smartphone",
      caption: "NOVA PRO SMARTPHONE / ₦625,000"
    },
    {
      image: "assets/images/laptops/airlite-laptop.avif",
      alt: "AirLite Ultrabook 14",
      caption: "AIRLITE ULTRABOOK 14 / ₦1,249,000"
    },
    {
      image: "assets/images/smartwatches/pulse-smartwatch.avif",
      alt: "Pulse Smart Watch",
      caption: "PULSE SMART WATCH / ₦215,000"
    }
  ];

  var activeSlide = 0;
  var heroTimer = null;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function showSlide(slideNumber) {
    activeSlide = slideNumber;

    if (activeSlide < 0) {
      activeSlide = slides.length - 1;
    }

    if (activeSlide >= slides.length) {
      activeSlide = 0;
    }

    image.style.opacity = "0";

    window.setTimeout(function () {
      image.src = slides[activeSlide].image;
      image.alt = slides[activeSlide].alt;
      caption.innerText = slides[activeSlide].caption;
      image.style.opacity = "1";
    }, 180);

    for (var i = 0; i < controls.length; i++) {
      controls[i].setAttribute("aria-pressed", String(i === activeSlide));
    }
  }

  function stopHero() {
    if (heroTimer !== null) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  function startHero() {
    if (reducedMotion || document.hidden || heroTimer !== null) {
      return;
    }

    heroTimer = window.setInterval(function () {
      showSlide(activeSlide + 1);
    }, 5200);
  }

  for (var i = 0; i < controls.length; i++) {
    controls[i].onclick = function () {
      stopHero();
      showSlide(Number(this.dataset.heroSlide));
      startHero();
    };
  }

  var heroStage = image.closest(".hero-art");

  if (heroStage) {
    heroStage.onmouseenter = stopHero;
    heroStage.onmouseleave = startHero;
    heroStage.onfocusin = stopHero;
    heroStage.onfocusout = startHero;
  }

  document.onvisibilitychange = function () {
    if (document.hidden) {
      stopHero();
    } else {
      startHero();
    }
  };

  startHero();
}


if (document.body.dataset.page === "home") {
  setupHomePage();
  setupHero();
}

setupRevealEffects();
