document.addEventListener("DOMContentLoaded", () => {
  const accordions = document.querySelectorAll(".accordion-btn");

  accordions.forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.parentElement;
      const content = btn.nextElementSibling;

      // Alle anderen schließen
      document.querySelectorAll(".card").forEach(c => {
        if (c !== card) {
          c.classList.remove("open");
          const otherContent = c.querySelector(".accordion-content");
          if (otherContent) {
            otherContent.style.maxHeight = null;
            otherContent.style.opacity = 0;
          }
        }
      });

      // Toggle für angeklickte Karte
      if (card.classList.contains("open")) {
        card.classList.remove("open");
        content.style.maxHeight = null;
        content.style.opacity = 0;
      } else {
        card.classList.add("open");
        content.style.maxHeight = content.scrollHeight + "px";
        content.style.opacity = 1;

        // Automatisches Scrollen, dass Karte unter Header sichtbar ist
        const headerOffset = 130;
        const elementPosition = card.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerOffset - 20;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  });
});

// Button auswählen
const backToTopBtn = document.getElementById("back-to-top");

// Beim Scrollen prüfen
window.onscroll = function() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    backToTopBtn.style.display = "block"; // Button einblenden
  } else {
    backToTopBtn.style.display = "none";  // Button ausblenden
  }
};

// Beim Klicken nach oben scrollen
backToTopBtn.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"  // sanftes Scrollen
  });
});
