const languageButton = document.querySelector(".language-switch");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
const projectFilters = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

let language = "en";

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-en][data-sw]").forEach((element) => {
    const text = element.dataset[language];
    if (text !== undefined) element.innerHTML = text;
  });

  document.querySelectorAll("[data-placeholder-en][data-placeholder-sw]").forEach((element) => {
    element.placeholder = language === "en"
      ? element.dataset.placeholderEn
      : element.dataset.placeholderSw;
  });

  languageButton.firstChild.textContent = language === "en" ? "SW " : "EN ";
  languageButton.setAttribute(
    "aria-label",
    language === "en" ? "Switch language to Swahili" : "Badili lugha kwenda Kiingereza",
  );
  document.title = language === "en"
    ? "Civey PLC | Building what moves us forward"
    : "Civey PLC | Tunajenga kinachotusogeza mbele";
  document.querySelector('meta[name="description"]').content = language === "en"
    ? "Civey PLC delivers civil engineering, construction, surveying, quantity surveying and equipment services across Africa."
    : "Civey PLC hutoa huduma za uhandisi wa ujenzi, ukandarasi, upimaji, ukadiriaji wa gharama na vifaa barani Afrika.";
}

languageButton.addEventListener("click", () => {
  setLanguage(language === "en" ? "sw" : "en");
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", language === "en" ? "Open navigation" : "Fungua menyu");
});

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? (language === "en" ? "Open navigation" : "Fungua menyu") : (language === "en" ? "Close navigation" : "Funga menyu"),
  );
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", language === "en" ? "Open navigation" : "Fungua menyu");
  });
});

projectFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const status = filter.dataset.filter;
    projectFilters.forEach((button) => {
      const selected = button === filter;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    projectCards.forEach((card) => {
      card.hidden = status !== "all" && card.dataset.status !== status;
    });
  });
  filter.setAttribute("aria-pressed", String(filter.classList.contains("active")));
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const subject = `Civey PLC enquiry - ${formData.get("service")}`;
  const body = [
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    `Service: ${formData.get("service")}`,
    "",
    formData.get("message"),
  ].join("\n");
  const mailto = `mailto:civeyplc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formStatus.textContent = language === "en"
    ? "Opening your email application with the enquiry details."
    : "Tunafungua programu yako ya barua pepe ikiwa na maelezo ya swali.";
  window.location.href = mailto;
});

document.querySelector("#year").textContent = new Date().getFullYear();
