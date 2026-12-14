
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
   CARROSSEL DE ESPECIALIDADES
========================================= */

const specialtiesTrack = document.getElementById("specialties-track");
const specialtiesPrev = document.getElementById("specialties-prev");
const specialtiesNext = document.getElementById("specialties-next");

if (specialtiesTrack && specialtiesPrev && specialtiesNext) {

  const scrollCarousel = (direction) => {
    const card = specialtiesTrack.querySelector(".specialty-card");

    if (!card) return;

    const styles = window.getComputedStyle(specialtiesTrack);
    const gap = parseFloat(styles.columnGap) || 18;

    specialtiesTrack.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: "smooth"
    });
  };

  specialtiesNext.addEventListener("click", () => {
    scrollCarousel(1);
  });

  specialtiesPrev.addEventListener("click", () => {
    scrollCarousel(-1);
  });

}
