/* ===========================
   HERO TEXT ENTRANCE
=========================== */
window.addEventListener("load", () => {
  const heroText = document.querySelector(".hero-content");
  heroText.style.opacity = "0";
  heroText.style.transform = "translateY(40px)";

  setTimeout(() => {
    heroText.style.transition = "all 1s ease";
    heroText.style.opacity = "1";
    heroText.style.transform = "translateY(0)";
  }, 300);
});

/* ===========================
   SCROLL REVEAL (Intersection Observer)
=========================== */
const revealItems = document.querySelectorAll(
  ".menu-card, .product-card, .promise-item, .ticket-wrap, .heart-video, .footer-inner"
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach(item => {
  item.style.opacity = "0";
  item.style.transform = "translateY(40px)";
  item.style.transition = "all 0.8s ease";
  revealObserver.observe(item);
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    el.style.opacity = "1";
    el.style.transform = "translateY(0)";
  });
});

/* ===========================
   AUTO MENU SLIDER SCROLL
=========================== */
const menuSlider = document.querySelector(".menu-slider");
let scrollAmount = 0;

setInterval(() => {
  if (!menuSlider) return;

  scrollAmount += 180;
  if (scrollAmount >= menuSlider.scrollWidth - menuSlider.clientWidth) {
    scrollAmount = 0;
  }

  menuSlider.scrollTo({
    left: scrollAmount,
    behavior: "smooth"
  });
}, 3000);

/* ===========================
   PRODUCT CARD 3D HOVER
=========================== */
document.querySelectorAll(".product-card").forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = (y / rect.height - 0.5) * 10;
    const rotateY = (x / rect.width - 0.5) * -10;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});

/* ===========================
   WISHLIST HEART POP
=========================== */
document.querySelectorAll(".wishlist").forEach(heart => {
  heart.addEventListener("click", () => {
    heart.classList.add("liked");

    heart.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.4)" },
        { transform: "scale(1)" }
      ],
      { duration: 400, easing: "ease-out" }
    );
  });
});

/* ===========================
   VIDEO PLAY ON HOVER
=========================== */
document.querySelectorAll(".heart-video video").forEach(video => {
  video.addEventListener("mouseenter", () => video.play());
  video.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0;
  });
});

/* ===========================
   NAVBAR HIDE ON SCROLL
=========================== */
let lastScroll = 0;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll > lastScroll && currentScroll > 100) {
    navbar.style.transform = "translateY(-100%)";
  } else {
    navbar.style.transform = "translateY(0)";
  }

  navbar.style.transition = "transform 0.4s ease";
  lastScroll = currentScroll;
});


// CONTACT PAGE
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();

  const whatsappNumber = "2349161078008"; // Nigeria format
  const text = `Hello Folyn Bakery 👋%0A%0AName: ${name}%0AMessage: ${message}`;

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${text}`;
  window.open(whatsappURL, "_blank");
});
