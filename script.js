// Carousel
const carousel = document.querySelector(".carousel");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let scrollAmount = 0;

nextBtn.addEventListener("click", () => {
  carousel.scrollBy({ left: 220, behavior: "smooth" });
});

prevBtn.addEventListener("click", () => {
  carousel.scrollBy({ left: -220, behavior: "smooth" });
});
// Hero Slider
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) {
      slide.classList.add("active");
    }
  });
  index = (index + 1) % slides.length;
}

setInterval(showSlide, 4000); // 4 sec per image
// Animation for Why Us Image
const whyUsImage = document.querySelector(".why-us .image img");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      whyUsImage.classList.add("show"); // Add animation class
    }
  });
}, { threshold: 0.5 }); // Trigger when 50% visible

observer.observe(whyUsImage);
const cards = document.querySelectorAll(".service-card");
let current = 0;

// Function to update active card
function updateCards() {
  cards.forEach((card, index) => {
    card.classList.remove("active");
    card.style.zIndex = "1";  // sab peeche
    if (index === current) {
      card.classList.add("active");
      card.style.zIndex = "10"; // center card upar
    }
  });
}

// Buttons
document.getElementById("next").addEventListener("click", () => {
  current = (current + 1) % cards.length;
  updateCards();
});

document.getElementById("prev").addEventListener("click", () => {
  current = (current - 1 + cards.length) % cards.length;
  updateCards();
});

// Initial state
updateCards();
