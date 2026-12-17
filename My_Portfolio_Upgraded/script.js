document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const backToTop = document.getElementById("back-to-top");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  // Restore the visitor's theme preference when possible.
  const savedTheme = localStorage.getItem("chala-portfolio-theme");
  if (savedTheme === "light") body.classList.add("light");
  updateThemeButton();

  function updateThemeButton() {
    const light = body.classList.contains("light");
    themeIcon.textContent = light ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    themeToggle.title = light ? "Switch to dark mode" : "Switch to light mode";
  }

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light");
    localStorage.setItem("chala-portfolio-theme", body.classList.contains("light") ? "light" : "dark");
    updateThemeButton();
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Filter the sample project cards by category.
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const projectCount = document.getElementById("project-count");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => item.classList.toggle("active", item === button));
      let visible = 0;
      projectCards.forEach(card => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible++;
      });
      projectCount.textContent = `${visible} ${visible === 1 ? "project" : "projects"}`;
    });
  });

  // Build a downloadable text profile. Replace details with a formal CV when ready.
  document.getElementById("download-cv").addEventListener("click", () => {
    const profile = `CHALA BEKELE
Computer Science Student | Dilla University

ABOUT
Computer Science student interested in technology, creative problem-solving and building useful digital experiences.

EDUCATION
Dilla University
Department: Computer Science

SKILLS
HTML, CSS, JavaScript, Python, Java
Learning, creativity and teamwork

CONTACT
Email: chalbekele32@gmail.com
Location: Ethiopia

This profile was generated from my personal portfolio.`;
    const blob = new Blob([profile], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Chala_Bekele_Profile.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  // This static-site form prepares an email; it does not send or store messages itself.
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const bodyText = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
    formStatus.textContent = "Opening your email application…";
    window.location.href = `mailto:chalbekele32@gmail.com?subject=${subject}&body=${bodyText}`;
  });

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.getElementById("year").textContent = new Date().getFullYear();

  // Highlight the navigation item for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.querySelectorAll("a").forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
  }
});
