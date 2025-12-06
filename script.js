document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll with navbar offset
  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;

    const y = el.getBoundingClientRect().top + window.pageYOffset - 110;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  }

  // Make it available for inline onclick="scrollToSection('contact')"
  window.scrollToSection = scrollToSection;

  // Nav link click
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      document
        .querySelectorAll(".nav-link")
        .forEach((l) => l.classList.remove("active"));

      link.classList.add("active");

      const target = link.getAttribute("data-target");
      if (target) scrollToSection(target);

      const navLinks = document.getElementById("navLinks");
      navLinks.classList.remove("open");
    });
  });

  // Mobile toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }
});
