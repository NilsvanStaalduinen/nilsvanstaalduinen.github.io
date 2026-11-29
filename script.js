document.getElementById("year").textContent = new Date().getFullYear();

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.style.opacity = link.hash === `#${entry.target.id}` ? "1" : "";
      });
    });
  },
  { rootMargin: "-40% 0px -55%" }
);

sections.forEach((section) => observer.observe(section));
