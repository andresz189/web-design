// ==========================================================
//   THEME TOGGLE (Light ↔ Dark)
//   Flips the data-theme attribute on <body>, which triggers
//   the CSS variable overrides defined in styles.css
// ==========================================================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
  const current = body.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  body.setAttribute('data-theme', next);
  themeToggle.innerHTML = next === 'dark' ? '<img src="img/moon.png" alt="Toggle theme">' : '<img src="img/sun.png" alt="Toggle theme">';
});

// ==========================================================
//   MOBILE MENU TOGGLE
//   Shows/hides the nav links on small screens via the
//   .open class, which is styled in styles.css
// ==========================================================
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu when any nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ==========================================================
//   SCROLL REVEAL
//   Uses IntersectionObserver to watch every element with
//   the .reveal class. Once it enters the viewport (15%
//   threshold), the .visible class is added, which triggers
//   the CSS fade-up transition defined in styles.css
// ==========================================================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.15   // ✏️ Lower this (e.g. 0.05) to trigger earlier, raise it to trigger later
});

revealElements.forEach(el => revealObserver.observe(el));
