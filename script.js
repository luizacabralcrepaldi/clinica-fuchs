/*
  CONFIGURAÇÃO DO SITE
  Antes de apresentar ao cliente, substitua os valores abaixo:
  - whatsapp: DDI + DDD + número, somente números (ex.: 5511999999999)
  - instagram: endereço completo do perfil da clínica
*/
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

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
  });
});
