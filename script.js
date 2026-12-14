
/* =========================================
   CONFIGURAÇÃO DO SITE
========================================= */

const CONFIG = {
  whatsapp: "5511999999999",
  mensagem: "Olá! Gostaria de mais informações sobre os atendimentos da Clínica Fuchs.",
  instagram: "https://www.instagram.com/clinicafuchs/"
};

const whatsappUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagem)}`;

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = whatsappUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.querySelectorAll("[data-instagram]").forEach((link) => {
  link.href = CONFIG.instagram;
});

document.querySelector("#year").textContent = new Date().getFullYear();


/* =========================================
   MENU MOBILE
========================================= */

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu" : "Abrir menu"
    );
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
    });
  });
}


/* =========================================
   CARROSSEL AUTOMÁTICO DE ESPECIALIDADES
========================================= */

const specialtiesTrack = document.getElementById("specialties-track");

if (specialtiesTrack) {
    let autoplayInterval;
    let isPaused = false;

    const getScrollAmount = () => {
        const card = specialtiesTrack.querySelector(".specialty-card");
        if (!card) return 0;

        const styles = window.getComputedStyle(specialtiesTrack);
        const gap = parseFloat(styles.columnGap) || 18;

        return card.getBoundingClientRect().width + gap;
    };

    const moveCarousel = () => {
        if (isPaused) return;

        const amount = getScrollAmount();
        if (!amount) return;

        const maxScroll =
            specialtiesTrack.scrollWidth - specialtiesTrack.clientWidth;

        if (specialtiesTrack.scrollLeft >= maxScroll - 5) {
            specialtiesTrack.scrollTo({
                left: 0,
                behavior: "smooth"
            });
        } else {
            specialtiesTrack.scrollBy({
                left: amount,
                behavior: "smooth"
            });
        }
    };

    const startAutoplay = () => {
        clearInterval(autoplayInterval);

        autoplayInterval = setInterval(moveCarousel, 3500);
    };

    const stopAutoplay = () => {
        clearInterval(autoplayInterval);
    };

    specialtiesTrack.addEventListener("mouseenter", () => {
        isPaused = true;
        stopAutoplay();
    });

    specialtiesTrack.addEventListener("mouseleave", () => {
        isPaused = false;
        startAutoplay();
    });

    specialtiesTrack.addEventListener("touchstart", stopAutoplay);

    specialtiesTrack.addEventListener("touchend", () => {
        startAutoplay();
    });

    startAutoplay();
}

/* =================================
   CARROSSEL AUTOMÁTICO DA ESTRUTURA
================================= */

const galleryTrack = document.getElementById("gallery-track");

if (galleryTrack) {
    let galleryInterval;
    let galleryPaused = false;

    const getGalleryScrollAmount = () => {
        const card = galleryTrack.querySelector(".gallery-card");
        if (!card) return 0;

        const styles = window.getComputedStyle(galleryTrack);
        const gap = parseFloat(styles.columnGap) || 20;

        return card.getBoundingClientRect().width + gap;
    };

    const moveGallery = () => {
        if (galleryPaused) return;

        const amount = getGalleryScrollAmount();
        if (!amount) return;

        const maxScroll =
            galleryTrack.scrollWidth - galleryTrack.clientWidth;

        if (galleryTrack.scrollLeft >= maxScroll - 5) {
            galleryTrack.scrollTo({
                left: 0,
                behavior: "smooth"
            });
        } else {
            galleryTrack.scrollBy({
                left: amount,
                behavior: "smooth"
            });
        }
    };

    const startGallery = () => {
        clearInterval(galleryInterval);
        galleryInterval = setInterval(moveGallery, 3500);
    };

    const stopGallery = () => {
        clearInterval(galleryInterval);
    };

    galleryTrack.addEventListener("mouseenter", () => {
        galleryPaused = true;
        stopGallery();
    });

    galleryTrack.addEventListener("mouseleave", () => {
        galleryPaused = false;
        startGallery();
    });

    galleryTrack.addEventListener("touchstart", stopGallery);

    galleryTrack.addEventListener("touchend", () => {
        startGallery();
    });

    startGallery();
}
