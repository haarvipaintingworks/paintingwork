const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const languageToggle = document.getElementById("languageToggle");
let currentLanguage = "en";

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "gu" : "en";
  document.documentElement.lang = currentLanguage === "gu" ? "gu" : "en";
  document.body.classList.toggle("gujarati", currentLanguage === "gu");
  document.querySelectorAll("[data-en][data-gu]").forEach(element => {
    element.innerHTML = element.dataset[currentLanguage];
  });
  languageToggle.textContent = currentLanguage === "en" ? "ગુજરાતી" : "English";
});

document.getElementById("year").textContent = new Date().getFullYear();
