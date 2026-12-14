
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
