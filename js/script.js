/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");

  // Change Icon
  const icon = menuBtn.querySelector("i");

  if (navbar.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }
});

/* =========================
   CLOSE MENU WHEN CLICK LINK
========================= */

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {

    navbar.classList.remove("active");

    const icon = menuBtn.querySelector("i");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  });
});

/* =========================
   HEADER SCROLL EFFECT
========================= */

window.addEventListener("scroll", () => {

  const header = document.querySelector(".header");

  if (window.scrollY > 50) {
    header.style.background = "#000";
    header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.5)";
  } else {
    header.style.background = "rgba(0,0,0,0.7)";
    header.style.boxShadow = "none";
  }

});

/* =========================
   CONTACT FORM
========================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const inputs = contactForm.querySelectorAll("input, textarea");

    let isValid = true;

    inputs.forEach((input) => {

      if (input.value.trim() === "") {
        isValid = false;
        input.style.border = "1px solid red";
      } else {
        input.style.border = "none";
      }

    });

    if (isValid) {

      alert("Message Sent Successfully!");

      contactForm.reset();

    } else {

      alert("Please fill all fields!");

    }

  });

}

/* =========================
   SCROLL ANIMATION
========================= */

const cards = document.querySelectorAll(
  ".feature-card, .service-card, .trainer-card, .price-card, .faq-box"
);

const observer = new IntersectionObserver(

  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0px)";

      }

    });

  },

  {
    threshold: 0.2,
  }

);

cards.forEach((card) => {

  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  card.style.transition = "0.6s ease";

  observer.observe(card);

});

/* =========================
   COUNTER ANIMATION
========================= */

const counters = document.querySelectorAll(
  ".stat-box h2, .achievement-box h3"
);

const speed = 200;

counters.forEach((counter) => {

  const updateCounter = () => {

    const target = +counter.innerText.replace("+", "");
    const count = +counter.innerText.replace("+", "");

    const increment = target / speed;

    if (count < target) {

      counter.innerText = `${Math.ceil(count + increment)}+`;

      setTimeout(updateCounter, 20);

    } else {

      counter.innerText = `${target}+`;

    }

  };

  updateCounter();

});

/* =========================
   SMOOTH BUTTON HOVER EFFECT
========================= */

const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn) => {

  btn.addEventListener("mouseenter", () => {

    btn.style.transform = "translateY(-4px)";

  });

  btn.addEventListener("mouseleave", () => {

    btn.style.transform = "translateY(0px)";

  });

});

/* =========================
   ACTIVE NAV LINK ON SCROLL
========================= */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach((section) => {

    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }

  });

  navItems.forEach((link) => {

    link.classList.remove("active");

    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }

  });

});

/* =========================
   PAGE LOADER EFFECT
========================= */

window.addEventListener("load", () => {

  document.body.style.opacity = "0";

  setTimeout(() => {

    document.body.style.transition = "opacity 0.8s ease";
    document.body.style.opacity = "1";

  }, 100);

});

/* =========================
   BACK TO TOP BUTTON
========================= */

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.classList.add("top-btn");

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.background = "#ff3c00";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });

});