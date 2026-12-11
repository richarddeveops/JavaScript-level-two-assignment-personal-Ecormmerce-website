function setupHomePage() {
  renderProducts("featured-grid", products.slice(0, 4));
}

function setupHero() {
  const image = document.getElementById("hero-feature-image");
  const caption = document.getElementById("hero-feature-caption");
  const controls = document.querySelectorAll("[data-hero-slide]");

  if (image && caption && controls.length > 0) {
    const slides = [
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

    let activeSlide = 0;
    let heroTimer = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function showSlide(slideNumber) {
      activeSlide = slideNumber;

      if (activeSlide < 0) {
        activeSlide = slides.length - 1;
      } else if (activeSlide >= slides.length) {
        activeSlide = 0;
      }

      image.style.opacity = "0";

      window.setTimeout(function () {
        image.src = slides[activeSlide].image;
        image.alt = slides[activeSlide].alt;
        caption.innerText = slides[activeSlide].caption;
        image.style.opacity = "1";
      }, 180);

      for (let i = 0; i < controls.length; i++) {
        controls[i].setAttribute("aria-pressed", String(i === activeSlide));
      }
    }

    function stopHero() {
      if (heroTimer > 0) {
        window.clearInterval(heroTimer);
        heroTimer = 0;
      }
    }

    function startHero() {
      if (!reducedMotion && !document.hidden && heroTimer === 0) {
        heroTimer = window.setInterval(function () {
          showSlide(activeSlide + 1);
        }, 5200);
      }
    }

    for (let i = 0; i < controls.length; i++) {
      controls[i].onclick = function () {
        stopHero();
        showSlide(Number(this.dataset.heroSlide));
        startHero();
      };
    }

    const heroStage = image.closest(".hero-art");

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
}

if (document.body.dataset.page === "home") {
  setupHomePage();
  setupHero();
}

setupRevealEffects();