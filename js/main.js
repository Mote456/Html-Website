/**
 * PM MEDIA DIGITAL MARKETING - MASTER JAVASCRIPT LOGIC
 * Features: Dark/Light Theme Switcher, Mobile Drawer, ROI Calculator,
 * Portfolio Filter, FAQ Accordion, Service Estimator, Form Validation & Toast
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeSwitcher();
  initMobileDrawer();
  initDesktopDropdown();
  initMobileDropdown();
  initActiveNav();
  initRoiCalculator();
  initPortfolioFilter();
  initFaqAccordion();
  initServiceEstimator();
  initFormsAndToast();
  initBackToTop();
  initJourneyStepper();
  initTestimonialSlider();
});

/* ==========================================================================
   1. Theme Switcher (Dark/Light Mode with Logo Swap & Persistence)
   ========================================================================== */
function initThemeSwitcher() {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const savedTheme = localStorage.getItem('pm_theme') || 'dark';

  if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    updateThemeUI('light');
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      
      if (newTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      
      localStorage.setItem('pm_theme', newTheme);
      updateThemeUI(newTheme);
    });
  });
}

function updateThemeUI(theme) {
  const toggleIcons = document.querySelectorAll('.theme-toggle-btn i');
  const brandLogos = document.querySelectorAll('.logo-img');

  toggleIcons.forEach(icon => {
    if (theme === 'light') {
      icon.className = 'fas fa-moon';
    } else {
      icon.className = 'fas fa-sun';
    }
  });

  brandLogos.forEach(logo => {
    if (theme === 'light') {
      logo.src = 'assets/images/logo-dark.svg';
    } else {
      logo.src = 'assets/images/logo.svg';
    }
  });
}

/* ==========================================================================
   2. Mobile Navigation Drawer
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.querySelector('.mobile-toggle-btn');
  const drawer = document.querySelector('.mobile-drawer');
  const closeBtn = document.querySelector('.drawer-close-btn');
  const overlay = document.querySelector('.drawer-overlay');
  const drawerLinks = document.querySelectorAll('.mobile-nav-links a');

  if (!toggleBtn || !drawer || !overlay) return;

  function openDrawer() {
    drawer.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* ==========================================================================
   2b. Desktop Navbar Dropdown Click Toggle
   ========================================================================== */
function initDesktopDropdown() {
  const dropdownItems = document.querySelectorAll('.nav-item.dropdown');

  dropdownItems.forEach(item => {
    const toggleBtn = item.querySelector('.dropdown-toggle-btn');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const isOpen = item.classList.contains('show');

      // Close all dropdowns
      dropdownItems.forEach(d => d.classList.remove('show'));

      // Toggle state
      if (!isOpen) {
        item.classList.add('show');
      }
    });

    // Close when clicking any sub-link inside dropdown
    const subLinks = item.querySelectorAll('.dropdown-menu a');
    subLinks.forEach(subLink => {
      subLink.addEventListener('click', () => {
        item.classList.remove('show');
      });
    });
  });

  // Close when clicking outside anywhere on document
  document.addEventListener('click', (e) => {
    dropdownItems.forEach(item => {
      if (!item.contains(e.target)) {
        item.classList.remove('show');
      }
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdownItems.forEach(item => item.classList.remove('show'));
    }
  });
}

/* ==========================================================================
   2c. Mobile Submenu Accordion Toggle
   ========================================================================== */
function initMobileDropdown() {
  const mobileDropdowns = document.querySelectorAll('.mobile-dropdown');

  mobileDropdowns.forEach(dropdown => {
    const toggleBtn = dropdown.querySelector('.mobile-dropdown-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });
  });
}

/* ==========================================================================
   3. Active Link Highlighting
   ========================================================================== */
function initActiveNav() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-links > a, .mobile-dropdown-header > a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const linkPath = href.split('#')[0];
    if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ==========================================================================
   4. Interactive ROI Calculator Widget
   ========================================================================== */
function initRoiCalculator() {
  const slider = document.getElementById('roiBudgetSlider');
  const budgetDisplay = document.getElementById('roiBudgetValue');
  const trafficDisplay = document.getElementById('roiEstTraffic');
  const leadsDisplay = document.getElementById('roiEstLeads');
  const revenueDisplay = document.getElementById('roiEstRevenue');

  if (!slider) return;

  function calculateROI() {
    const budget = parseInt(slider.value);
    
    // Formatting currency in Indian Rupees (₹)
    budgetDisplay.textContent = `₹${budget.toLocaleString('en-IN')}/mo`;
    
    // Estimation formulas
    const estimatedTraffic = Math.round(budget * 0.25);
    const estimatedLeads = Math.round(estimatedTraffic * 0.042);
    const projectedRevenue = Math.round(estimatedLeads * 65000);

    if (trafficDisplay) trafficDisplay.textContent = estimatedTraffic.toLocaleString('en-IN');
    if (leadsDisplay) leadsDisplay.textContent = estimatedLeads.toLocaleString('en-IN');
    if (revenueDisplay) revenueDisplay.textContent = `₹${projectedRevenue.toLocaleString('en-IN')}`;
  }

  slider.addEventListener('input', calculateROI);
  calculateROI(); // initial run
}

/* ==========================================================================
   5. Portfolio Filter Tabs
   ========================================================================== */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const caseCards = document.querySelectorAll('.case-card');

  if (!filterBtns.length || !caseCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      caseCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            if (card.style.opacity === '0') card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ==========================================================================
   6. Interactive FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      faqItems.forEach(otherItem => otherItem.classList.remove('active'));
      
      // Toggle clicked item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   7. Service Cost Estimator Widget (on services.html)
   ========================================================================== */
function initServiceEstimator() {
  const estimatorForm = document.getElementById('serviceEstimatorForm');
  const priceDisplay = document.getElementById('estimatorTotalPrice');

  if (!estimatorForm || !priceDisplay) return;

  function calculateEstimate() {
    let total = 95000; // Base package fee in INR
    
    const checkboxes = estimatorForm.querySelectorAll('input[type="checkbox"]:checked');
    checkboxes.forEach(cb => {
      total += parseInt(cb.value || 0);
    });

    const companyScale = estimatorForm.querySelector('input[name="companyScale"]:checked');
    if (companyScale) {
      total *= parseFloat(companyScale.value || 1);
    }

    priceDisplay.textContent = `₹${Math.round(total).toLocaleString('en-IN')}/mo`;
  }

  estimatorForm.addEventListener('change', calculateEstimate);
  calculateEstimate();
}

/* ==========================================================================
   8. Form Validation & Toast Notification Feedback
   ========================================================================== */
function initFormsAndToast() {
  const contactForms = document.querySelectorAll('.contact-form, .newsletter-form');

  contactForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic input check
      const inputs = form.querySelectorAll('input[required], textarea[required]');
      let isValid = true;

      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = '#EF4444';
        } else {
          input.style.borderColor = '';
        }
      });

      if (isValid) {
        showToast('🚀 Thank you! Our growth team will contact you within 15 minutes.');
        form.reset();
      } else {
        showToast('⚠️ Please fill out all required fields.');
      }
    });
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast-msg');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

/* ==========================================================================
   9. Back To Top Smooth Scroll
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top-btn');
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   10. Journey Horizontal Stepper Controls
   ========================================================================== */
function initJourneyStepper() {
  const container = document.getElementById('journeyStepperScroll');
  const prevBtn = document.getElementById('stepperPrevBtn');
  const nextBtn = document.getElementById('stepperNextBtn');
  const nodeBtns = document.querySelectorAll('.stepper-node-btn');

  if (!container) return;

  const cardWidth = 360;

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      container.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      container.scrollBy({ left: cardWidth, behavior: 'smooth' });
    });
  }

  nodeBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      nodeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cards = container.querySelectorAll('.stepper-card');
      if (cards[index]) {
        cards[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
      }
    });
  });

  container.addEventListener('scroll', () => {
    const cards = container.querySelectorAll('.stepper-card');
    const scrollLeft = container.scrollLeft;
    cards.forEach((card, index) => {
      const cardLeft = card.offsetLeft - container.offsetLeft;
      if (Math.abs(scrollLeft - cardLeft) < 180) {
        nodeBtns.forEach(b => b.classList.remove('active'));
        if (nodeBtns[index]) nodeBtns[index].classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   12. Testimonial Single Spotlight Slider
   ========================================================================== */
function initTestimonialSlider() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('testimonialPrevBtn');
  const nextBtn = document.getElementById('testimonialNextBtn');
  const dots = document.querySelectorAll('.testimonial-dot');

  if (!slides.length) return;

  let currentIndex = 0;
  let autoTimer = null;

  function showSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentIndex = index;

    slides.forEach((slide, i) => {
      if (i === currentIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoTimer = setInterval(() => {
      showSlide(currentIndex + 1);
    }, 6000);
  }

  function stopAutoPlay() {
    if (autoTimer) clearInterval(autoTimer);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      showSlide(currentIndex - 1);
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      showSlide(currentIndex + 1);
      startAutoPlay();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const slideIdx = parseInt(e.currentTarget.getAttribute('data-slide'), 10);
      if (!isNaN(slideIdx)) {
        showSlide(slideIdx);
        startAutoPlay();
      }
    });
  });

  startAutoPlay();
}



