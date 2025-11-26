
/* ====== Mobile Menu Toggle ====== */
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

/* ====== Close menu when clicking a link ====== */
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

/* ====== Scroll Animation ====== */
const revealElements = document.querySelectorAll("section, .project-card, .skill-box");

function revealOnScroll() {
  let windowHeight = window.innerHeight;

  revealElements.forEach(el => {
    let revealTop = el.getBoundingClientRect().top;

    if (revealTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

