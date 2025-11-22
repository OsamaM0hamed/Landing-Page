// main.js (defer loaded)

// DOM helpers
const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);

// Set current year in footer
document.addEventListener('DOMContentLoaded', () => {
  const y = new Date().getFullYear();
  const el = document.getElementById('year');
  if (el) el.textContent = y;
});

// NAV toggle (mobile)
(function navToggle() {
  const navToggleBtn = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (!navToggleBtn || !navLinks) return;

  navToggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    navToggleBtn.classList.toggle('open');
  });

  // close nav on link click (mobile)
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('show'));
  });
})();

// Smooth scroll for internal links
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const href = a.getAttribute('href');
  if (href === '#') return;
  const target = document.querySelector(href);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// Simple form handler (prevents actual submit for demo)
document.addEventListener('submit', (e) => {
  const form = e.target;
  if (form.matches('.contact-form')) {
    e.preventDefault();
    // simple validation
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const msg = form.querySelector('[name="message"]').value.trim();

    if (!name || !email || !msg) {
      alert('من فضلك املأ كل الحقول المطلوبة.');
      return;
    }

    // feedback (in real project here you'd send via AJAX)
    alert('تم استلام رسالتك. شكرًا لتواصلك معنا!');
    form.reset();
  }
});

// Init AOS after page load
window.addEventListener('load', () => {
  if (window.AOS) {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80
    });
  }
});

// Lightweight IntersectionObserver to slightly enhance images (lazy already used)
// Add reveal class when visible (extra to AOS)
(function cardReveal() {
  const cards = document.querySelectorAll('.card, .team-card');
  if (!('IntersectionObserver' in window) || !cards.length) {
    cards.forEach(c => c.classList.add('visible'));
    return;
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  cards.forEach(c => io.observe(c));
})();
