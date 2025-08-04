document.addEventListener("DOMContentLoaded", function () {
  // Smooth scrolling
  const navLinks = document.querySelectorAll("nav a[href^='#']");
  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 60,
          behavior: "smooth"
        });
      }
    });
  });

  // Highlight active section in navbar
  const sections = document.querySelectorAll("main section");
  const navItems = document.querySelectorAll("nav a");

  window.addEventListener("scroll", () => {
    let scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        const currentId = section.getAttribute("id");
        navItems.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href").includes(currentId)) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  // Form submission confirmation
  const form = document.getElementById("booking-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    alert(`Thank you, ${name}! Your reservation has been submitted.`);

    form.reset();
  });
});
