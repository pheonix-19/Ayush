// Grab commonly used DOM elements by their IDs so we can attach
// event listeners and manipulate them later in the script.
// You can edit these IDs if your HTML uses different names.
const menuBtn = document.getElementById("menuBtn"); // Hamburger / menu button
const navMenu = document.getElementById("navMenu"); // Navigation menu to show/hide
const themeToggle = document.getElementById("themeToggle"); // Button that toggles light/dark theme
const cursorGlow = document.getElementById("cursorGlow"); // Element that follows the mouse to create a glow effect
const scrollProgress = document.getElementById("scrollProgress");
const pageLoader = document.getElementById("pageLoader");
const loaderStart = Date.now();
const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const coarsePointerQuery = window.matchMedia("(hover: none), (pointer: coarse)");
const smallScreenQuery = window.matchMedia("(max-width: 720px)");
const prefersReducedMotion = reduceMotionQuery.matches;
const isTouchLike = coarsePointerQuery.matches;
const isMobileViewport = smallScreenQuery.matches;

function hidePageLoader() {
  if (!pageLoader) return;
  const delay = Math.max(0, 900 - (Date.now() - loaderStart));
  setTimeout(() => {
    pageLoader.classList.add("is-hidden");
    setTimeout(() => pageLoader.remove(), 650);
  }, delay);
}
window.addEventListener("load", hidePageLoader);
setTimeout(hidePageLoader, 3500);

// Toggle the navigation menu open/closed when the menu button is clicked.
menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("show");
  menuBtn.classList.toggle("active", navMenu.classList.contains("show"));
});

// Close the nav menu when any nav link is clicked (useful for mobile views).
document.querySelectorAll(".nav-menu a").forEach(link =>
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
    menuBtn.classList.remove("active");
  })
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
if (cursorGlow && !isTouchLike && !prefersReducedMotion) {
  window.addEventListener("mousemove", e => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
  }, { passive: true });
}

function updateScrollProgress() {
  if (!scrollProgress) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
}

const navLinks = document.querySelectorAll(".nav-menu a[href^='#']");
const sections = Array.from(navLinks)
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean)
  .sort((a, b) => a.offsetTop - b.offsetTop);
function updateActiveNav() {
  const current = sections.reduce((active, section) =>
    window.scrollY + 140 >= section.offsetTop ? section : active
  , sections[0]);
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
  });
}
let scrollFrame = null;
function handleScroll() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    updateScrollProgress();
    updateActiveNav();
    revealOnScroll();
    runCounters();
    scrollFrame = null;
  });
}
window.addEventListener("scroll", handleScroll, { passive: true });
window.addEventListener("load", handleScroll);

const tiltCards = document.querySelectorAll(".glass-card,.project-card,.education-card,.cert-item,.freelance-card,.contact-copy,.contact-form");
if (!isTouchLike && !prefersReducedMotion) {
  tiltCards.forEach(card => {
    card.classList.add("tilt-card");
    if (card.classList.contains("project-card")) card.classList.add("project-tilt-card");
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const strength = card.classList.contains("project-card") ? 14 : 7;
      card.style.setProperty("--tilt-y", `${(x - 0.5) * strength}deg`);
      card.style.setProperty("--tilt-x", `${(0.5 - y) * strength}deg`);
      card.style.setProperty("--glow-x", `${x * 100}%`);
      card.style.setProperty("--glow-y", `${y * 100}%`);
    });
    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--glow-x", "50%");
      card.style.setProperty("--glow-y", "50%");
    });
  });
}

const magneticItems = document.querySelectorAll(".btn,.social-row a,.project-link,.cert-item a");
if (!isTouchLike && !prefersReducedMotion) {
  magneticItems.forEach(item => {
    item.classList.add("magnetic-item");
    item.addEventListener("mousemove", event => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      item.style.setProperty("--magnet-x", `${x * 0.22}px`);
      item.style.setProperty("--magnet-y", `${y * 0.32}px`);
    });
    item.addEventListener("mouseleave", () => {
      item.style.setProperty("--magnet-x", "0px");
      item.style.setProperty("--magnet-y", "0px");
    });
  });
}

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
revealItems.forEach((item, index) => {
  item.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
  if (item.classList.contains("section-title")) item.classList.add("reveal-left");
  else if (item.classList.contains("project-card")) item.classList.add("reveal-zoom");
  else if (item.classList.contains("glass-card") || item.classList.contains("education-card")) item.classList.add("reveal-up");
  else if (item.classList.contains("contact-form")) item.classList.add("reveal-right");
});
document.querySelectorAll(".timeline-item,.cert-item").forEach((item, index) => {
  item.classList.add("reveal-child");
  item.style.setProperty("--reveal-delay", `${Math.min(index, 8) * 75}ms`);
});
function revealOnScroll() {
  const trigger = window.innerHeight * 0.88;
  revealItems.forEach(item => {
    if (item.getBoundingClientRect().top < trigger) item.classList.add("active");
  });
  document.querySelectorAll(".timeline.active .timeline-item,.cert-list.active .cert-item").forEach(item => {
    item.classList.add("active");
  });
}
window.addEventListener("load", revealOnScroll);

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
window.addEventListener("load", runCounters);

// Particle background on a canvas. The canvas should exist in HTML with
// the id `particleCanvas`. This creates floating particles and draws
// connecting lines when particles are near each other.
const canvas = document.getElementById("particleCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;
let particles = [];
let lastParticleFrame = 0;

function resizeCanvas() {
  if (!canvas) return;
  if (prefersReducedMotion || smallScreenQuery.matches) {
    particles = [];
    canvas.width = 1;
    canvas.height = 1;
    return;
  }
  // Match canvas size to the window size so particles fill the screen.
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = 42;
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.32,
    vy: (Math.random() - 0.5) * 0.32,
    r: Math.random() * 2 + 0.6,
  }));
}

function animateParticles(timestamp = 0) {
  if (!ctx || prefersReducedMotion || smallScreenQuery.matches || !particles.length) return;
  const frameGap = 33;
  if (timestamp - lastParticleFrame < frameGap) {
    requestAnimationFrame(animateParticles);
    return;
  }
  lastParticleFrame = timestamp;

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
      const linkDistance = window.innerWidth < 700 ? 78 : 96;
      if (dist < linkDistance) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        // opacity decreases with distance
        ctx.strokeStyle = `rgba(34,211,238,${0.12 * (1 - dist / linkDistance)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(animateParticles);
}

// Keep canvas sized to the window
if (canvas && !prefersReducedMotion && !isMobileViewport) {
  window.addEventListener("resize", resizeCanvas, { passive: true });
  resizeCanvas();
  animateParticles();
}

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
