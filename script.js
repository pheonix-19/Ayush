// Grab commonly used DOM elements by their IDs so we can attach
// event listeners and manipulate them later in the script.
// You can edit these IDs if your HTML uses different names.
const menuBtn = document.getElementById("menuBtn"); // Hamburger / menu button
const navMenu = document.getElementById("navMenu"); // Navigation menu to show/hide
const themeToggle = document.getElementById("themeToggle"); // Button that toggles light/dark theme
const cursorGlow = document.getElementById("cursorGlow"); // Element that follows the mouse to create a glow effect

// Toggle the navigation menu open/closed when the menu button is clicked.
menuBtn.addEventListener("click", () => navMenu.classList.toggle("show"));

// Close the nav menu when any nav link is clicked (useful for mobile views).
document.querySelectorAll(".nav-menu a").forEach(link =>
  link.addEventListener("click", () => navMenu.classList.remove("show"))
);

// Theme toggle: switch between default/dark and light themes by toggling
// a `light` class on the body. The button text updates to indicate
// the opposite mode (moon for switching to dark, sun for light).
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
});

// Make the `cursorGlow` element follow the user's mouse cursor by
// positioning it at the mouse coordinates on each `mousemove` event.
// Note: for best results this element should be absolutely positioned
// in your CSS and pointer-events should be none so it doesn't block clicks.
window.addEventListener("mousemove", e => {
  cursorGlow.style.left = e.clientX + "px";
  cursorGlow.style.top = e.clientY + "px";
});

// Simple typing effect that types and deletes a list of words inside the
// element with id `typingText`. Edit the `words` array to change phrases.
const words = [
  "robotic systems",
  "embedded firmware",
  "AI assistants",
  "automation tools",
  "real-world solutions",
];
let wordIndex = 0; // which word in `words` we're on
let charIndex = 0; // which character position within the current word
let deleting = false; // whether we are deleting (true) or typing (false)
const typingText = document.getElementById("typingText");

function typeEffect() {
  const word = words[wordIndex];
  if (!deleting) {
    // Type the next character
    typingText.textContent = word.slice(0, charIndex + 1);
    charIndex++;
    // Once the whole word is typed, pause then start deleting
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(typeEffect, 1100); // pause on full word
      return;
    }
  } else {
    // Delete one character
    typingText.textContent = word.slice(0, charIndex - 1);
    charIndex--;
    // When fully deleted, move to next word and start typing
    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }
  // Adjust speed: deleting is usually faster than typing
  setTimeout(typeEffect, deleting ? 45 : 80);
}
typeEffect();

// Scroll reveal: elements with the `.reveal` class will receive the
// `.active` class when they come into view (at ~88% of viewport height).
// Use the `.active` class in CSS to animate or transition these elements.
const revealItems = document.querySelectorAll(".reveal");
function revealOnScroll() {
  const trigger = window.innerHeight * 0.88;
  revealItems.forEach(item => {
    if (item.getBoundingClientRect().top < trigger) item.classList.add("active");
  });
}
window.addEventListener("load", revealOnScroll);
window.addEventListener("scroll", revealOnScroll);

// Animated numeric counters. Add `data-count="123"` to elements to
// have them count up when the `.dashboard` container scrolls into view.
const counters = document.querySelectorAll("[data-count]");
let counted = false; // ensure counting happens only once
function runCounters() {
  if (counted) return;
  const dashboard = document.querySelector(".dashboard");
  // If there's no dashboard OR it's not yet in view, do nothing
  if (!dashboard || dashboard.getBoundingClientRect().top > window.innerHeight * 0.85) return;
  counted = true;
  counters.forEach(counter => {
    const target = Number(counter.dataset.count);
    let current = 0;
    // step size determines speed and smoothness; larger targets get larger steps
    const step = Math.max(1, Math.ceil(target / 45));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target + "+"; // append plus sign for style
        clearInterval(timer);
      } else counter.textContent = current;
    }, 25);
  });
}
window.addEventListener("scroll", runCounters);
window.addEventListener("load", runCounters);

// Project filtering: buttons with `.filter` should have a `data-filter`
// attribute. Project cards should have `data-category` describing their
// categories (comma-separated values work). Clicking a filter button
// shows/hides project cards accordingly.
const filters = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");
filters.forEach(button => {
  button.addEventListener("click", () => {
    // update active button styling
    filters.forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter; // e.g. "all", "embedded", "web"
    projectCards.forEach(card => {
      const category = card.dataset.category || "";
      card.style.display = filter === "all" || category.includes(filter) ? "block" : "none";
    });
  });
});

// Particle background on a canvas. The canvas should exist in HTML with
// the id `particleCanvas`. This creates floating particles and draws
// connecting lines when particles are near each other.
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  // Match canvas size to the window size so particles fill the screen.
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  // Fewer particles on narrow screens for performance.
  const count = window.innerWidth < 700 ? 45 : 85;
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: Math.random() * 2 + 0.6,
  }));
}

function animateParticles() {
  // Clear canvas each frame
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Update and draw each particle
  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    // bounce off edges
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(34,211,238,.55)"; // cyan-ish particle color
    ctx.fill();

    // Draw connecting lines to nearby particles for a network effect.
    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dx = p.x - q.x;
      const dy = p.y - q.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 105) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        // opacity decreases with distance
        ctx.strokeStyle = `rgba(34,211,238,${0.15 * (1 - dist / 105)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(animateParticles);
}

// Keep canvas sized to the window
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animateParticles();

// Fun Easter egg: detect the Konami code sequence and trigger an alert.
// The sequence tracked is: up, up, down, down, left, right, left, right, b, a
const konami = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];
let konamiIndex = 0;
window.addEventListener("keydown", e => {
  if (e.key === konami[konamiIndex]) {
    konamiIndex++;
    if (konamiIndex === konami.length) {
      alert("Welcome Engineer 🤖");
      konamiIndex = 0;
    }
  } else konamiIndex = 0; // reset if wrong key pressed
});
