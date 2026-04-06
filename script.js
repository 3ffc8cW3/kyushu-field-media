// Mobile menu toggle
const menuTrigger = document.getElementById('menu-trigger');
const nav = document.getElementById('nav');

menuTrigger.addEventListener('click', () => {
  nav.classList.toggle('is-open');
  menuTrigger.classList.toggle('is-active');
});

// Close mobile menu on link click
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuTrigger.classList.remove('is-active');
  });
});

// Header scroll effect
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 80) {
    header.style.boxShadow = '0 2px 20px rgba(0,0,0,.08)';
  } else {
    header.style.boxShadow = 'none';
  }
  lastScroll = currentScroll;
});

// Scroll-triggered fade-in animations
const observerOptions = {
  root: null,
  rootMargin: '0px 0px -60px 0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply fade-in to cards and sections
document.addEventListener('DOMContentLoaded', () => {
  const animTargets = document.querySelectorAll(
    '.feature-card, .partner-card, .usecase-card, .cta-card, .news-item, .section-header, .company-table-wrap, .hero-visual-card'
  );
  animTargets.forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${(i % 3) * 0.1}s`;
    observer.observe(el);
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  });
});
