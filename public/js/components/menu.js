// menu.js
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-menu");
  const header = document.querySelector("header");

  toggle.addEventListener("click", () => {
    header.classList.toggle("menu-open");
    menu.classList.toggle("active");
  });
});