/* ==========================================
   TUTU'S CHILL & BREW - MAIN JAVASCRIPT
   Core functionality and interactivity
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  initializeHeader();
  initializeNavigation();
  initializeScroll();
  initializeSmoothScroll();
});

/* ========== HEADER SCROLL EFFECT ========== */

function initializeHeader() {
  const header = document.querySelector('header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ========== MOBILE NAVIGATION ========== */

function initializeNavigation() {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('nav');
  const navLinks = document.querySelectorAll('nav a');

  if (!hamburger) return;

  // Toggle menu on hamburger click
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
  });

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      nav.classList.remove('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
      hamburger.classList.remove('active');
      nav.classList.remove('active');
    }
  });

  // Close menu on window resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
      hamburger.classList.remove('active');
      nav.classList.remove('active');
    }
  });
}

/* ========== SCROLL DETECTION ========== */

function initializeScroll() {
  window.addEventListener('scroll', () => {
    // Add any scroll-based animations here
  });
}

/* ========== SMOOTH SCROLLING FOR ANCHOR LINKS ========== */

function initializeSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      // Only handle valid internal links
      if (href !== '#' && href !== '#!') {
        e.preventDefault();
        const targetId = href.substring(1);
        const target = document.getElementById(targetId);

        if (target) {
          // Calculate offset for sticky header
          const headerHeight = document.querySelector('header').offsetHeight;
          const targetPosition = target.offsetTop - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

/* ========== UTILITY FUNCTIONS ========== */

// Check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.bottom >= 0
  );
}

// Add fade-in animation on scroll (for future use)
function observeElements() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('[data-observe]').forEach(el => {
    observer.observe(el);
  });
}

// Debounce function for resize events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Initialize observe if elements exist
window.addEventListener('load', () => {
  if (document.querySelector('[data-observe]')) {
    observeElements();
  }
});
