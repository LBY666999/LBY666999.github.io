/**
 * Academic Homepage - Main JavaScript
 * Handles: language switching, navigation, scroll effects, animations
 */

// ============================================
// Language Toggle
// ============================================
let currentLang = localStorage.getItem('lang') || 'en';

function initLanguage() {
  if (currentLang === 'zh') {
    setLanguage('zh');
  }
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'zh' : 'en';
  setLanguage(currentLang);
  localStorage.setItem('lang', currentLang);
}

function setLanguage(lang) {
  const enElements = document.querySelectorAll('.lang-en');
  const zhElements = document.querySelectorAll('.lang-zh');
  const langLabel = document.getElementById('langLabel');

  if (lang === 'zh') {
    enElements.forEach(el => el.style.display = 'none');
    zhElements.forEach(el => el.style.display = '');
    if (langLabel) langLabel.textContent = 'EN';
    document.documentElement.lang = 'zh-CN';
  } else {
    enElements.forEach(el => el.style.display = '');
    zhElements.forEach(el => el.style.display = 'none');
    if (langLabel) langLabel.textContent = '中文';
    document.documentElement.lang = 'en';
  }
}

// ============================================
// Sidebar Navigation
// ============================================
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  sidebar.classList.toggle('active');
  overlay.classList.toggle('active');
  document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
}

// Close sidebar when clicking a nav link (mobile)
document.addEventListener('click', function (e) {
  if (e.target.closest('.nav-link') && window.innerWidth <= 768) {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// ============================================
// Active Section Tracking
// ============================================
function updateActiveNav() {
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === currentSection) {
      link.classList.add('active');
    }
  });
}

// ============================================
// Back to Top
// ============================================
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateBackToTop() {
  const btn = document.getElementById('backToTop');
  if (btn) {
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }
}

// ============================================
// Publication Filters
// ============================================
function filterPublications(type) {
  const items = document.querySelectorAll('.pub-item');
  const filters = document.querySelectorAll('.pub-filter');

  filters.forEach(f => f.classList.remove('active'));
  event.target.classList.add('active');

  items.forEach(item => {
    if (type === 'all' || item.dataset.type === type) {
      item.style.display = '';
      item.style.animation = 'fadeInUp 0.4s ease-out';
    } else {
      item.style.display = 'none';
    }
  });
}

// ============================================
// Scroll Animations (Intersection Observer)
// ============================================
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ============================================
// Scroll Event Handler (throttled)
// ============================================
let ticking = false;

function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateActiveNav();
      updateBackToTop();
      ticking = false;
    });
    ticking = true;
  }
}

// ============================================
// Initialize
// ============================================
document.addEventListener('DOMContentLoaded', function () {
  initLanguage();
  initScrollAnimations();
  updateActiveNav();
  updateBackToTop();
});

window.addEventListener('scroll', onScroll, { passive: true });

// Handle window resize
window.addEventListener('resize', function () {
  if (window.innerWidth > 768) {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
});
