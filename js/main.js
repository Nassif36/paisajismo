const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.documentElement.classList.add("has-js");

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  navigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});

const revealElements = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const galleryImages = Array.from(document.querySelectorAll("[data-lightbox]"));
let activeImageIndex = 0;

function showLightboxImage(index) {
  activeImageIndex = (index + galleryImages.length) % galleryImages.length;
  const activeImage = galleryImages[activeImageIndex];
  lightboxImage.src = activeImage.dataset.lightbox;
  lightboxImage.alt = activeImage.querySelector("img").alt;
  lightboxCaption.textContent = activeImage.dataset.caption;
}

galleryImages.forEach((imageButton, index) => {
  imageButton.addEventListener("click", () => {
    showLightboxImage(index);
    lightbox.showModal();
  });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.querySelector(".lightbox-step--prev").addEventListener("click", () => showLightboxImage(activeImageIndex - 1));
lightbox.querySelector(".lightbox-step--next").addEventListener("click", () => showLightboxImage(activeImageIndex + 1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showLightboxImage(activeImageIndex - 1);
  if (event.key === "ArrowRight") showLightboxImage(activeImageIndex + 1);
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const message = [
    "Hola Paula, quisiera hacer una consulta.",
    "",
    `Nombre: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    `Tipo de consulta: ${formData.get("type")}`,
    `Mensaje: ${formData.get("message")}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/5491159309372?text=${encodeURIComponent(message)}`;
  const link = document.createElement("a");
  link.href = whatsappUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Abrir WhatsApp para enviar tu consulta";
  formFeedback.replaceChildren(document.createTextNode("Tu mensaje está listo. "), link);
});
