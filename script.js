const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  const dropdownToggles = navLinks.querySelectorAll(".has-dropdown > a");

  const closeMenu = () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.querySelectorAll(".has-dropdown.is-open").forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector(":scope > a").setAttribute("aria-expanded", "false");
    });
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    if (!isOpen) closeMenu();
  });

  dropdownToggles.forEach((toggle) => {
    toggle.addEventListener("click", (event) => {
      if (window.matchMedia("(max-width: 980px)").matches) {
        event.preventDefault();
        const item = toggle.parentElement;
        const isOpen = item.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".nav")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  navLinks.querySelectorAll("a:not([aria-haspopup])").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 980px)").matches) closeMenu();
    });
  });
}
