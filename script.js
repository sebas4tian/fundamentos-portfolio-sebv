document.addEventListener("DOMContentLoaded", () => {
  // ---- ABOUT pop out hola esto es por si lo lee profe ----
  const img = document.getElementById("about-img");
  const popup = document.getElementById("popup");
  const closeBtn = document.getElementById("closePopup");

  if (img) {
    img.addEventListener("mouseenter", () => img.classList.add("zoom"));
    img.addEventListener("mouseleave", () => img.classList.remove("zoom"));

    img.addEventListener("click", () => {
      if (!popup) return;
      popup.style.display = (popup.style.display === "flex") ? "none" : "flex";
    });
  }

  if (closeBtn && popup) {
    closeBtn.addEventListener("click", () => {
      popup.style.display = "none";
    });
  }

  // ---- SCROLL REVEAL ----
  function revealOnScroll() {
    const elements = document.querySelectorAll(".reveal");
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  window.addEventListener("load", revealOnScroll);
  revealOnScroll();
});
