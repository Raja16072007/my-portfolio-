// Typing Effect
const words = ["Frontend Developer", "Creative Designer", "JavaScript Expert"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;
const typing = document.getElementById("typing");

function type() {
  currentWord = words[i];
  if (isDeleting) {
    typing.textContent = currentWord.substring(0, j--);
    if (j < 0) {
      isDeleting = false;
      i = (i + 1) % words.length;
    }
  } else {
    typing.textContent = currentWord.substring(0, j++);
    if (j > currentWord.length) {
      isDeleting = true;
    }
  }
  setTimeout(type, 100);
}
type();

// Scroll Reveal Animation
function reveal() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", reveal);

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  document.getElementById("formMessage").textContent = "Message Sent Successfully!";
});