/* ========================================
   X-Lab — Interactions
   ======================================== */

// Smooth reveal on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe elements
document.addEventListener('DOMContentLoaded', () => {
  // Add fade-in class to elements
  const animateElements = document.querySelectorAll(
    '.tool-card, .section-header, .about-content, .incubator-empty, .project-card'
  );

  animateElements.forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${i % 3 * 100}ms`;
    observer.observe(el);
  });

  // Nav background on scroll
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  });

  // Counter animation for hero stats
  animateCounters();
});

// Fade-in styles (injected dynamically)
const style = document.createElement('style');
style.textContent = `
  .fade-in {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .fade-in.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .nav-scrolled {
    background: rgba(10, 10, 15, 0.95) !important;
    box-shadow: 0 1px 20px rgba(0, 0, 0, 0.3);
  }
`;
document.head.appendChild(style);

// Simple counter animation
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    const text = counter.textContent;
    const target = parseInt(text);
    if (isNaN(target)) return; // skip non-numeric (e.g. ∞)

    counter.textContent = '0';
    let current = 0;
    const increment = Math.max(1, Math.floor(target / 30));
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = current;
      }
    }, 40);
  });
}
