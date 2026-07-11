/* ==========================================================================
   CORSCORE — Core JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- Sticky Navbar ---
  const navbar = document.getElementById('navbar');
  const handleScrollNavbar = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScrollNavbar, { passive: true });
  handleScrollNavbar();

  // --- Mobile Hamburger Menu ---
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  const toggleMobileMenu = () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  const closeMobileMenu = () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', toggleMobileMenu);

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });

  // --- Active Navigation Link Highlighting ---
  const sections = document.querySelectorAll('section[id]');
  const navLinkItems = document.querySelectorAll('.nav-link');

  const updateActiveLink = () => {
    let currentSection = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinkItems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  window.addEventListener('load', updateActiveLink);

  // --- Smooth Scrolling for Anchors ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        closeMobileMenu();

        const offsetTop = targetElement.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- Contact Form Validation ---
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      let isFormValid = true;

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const serviceSelect = document.getElementById('service');
      const messageText = document.getElementById('message');

      // Name Validation
      if (!nameInput.value.trim()) {
        nameInput.closest('.form-group').classList.add('error');
        isFormValid = false;
      } else {
        nameInput.closest('.form-group').classList.remove('error');
      }

      // Email Validation
      const emailRegexp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegexp.test(emailInput.value.trim())) {
        emailInput.closest('.form-group').classList.add('error');
        isFormValid = false;
      } else {
        emailInput.closest('.form-group').classList.remove('error');
      }

      // Service Validation
      if (!serviceSelect.value) {
        serviceSelect.closest('.form-group').classList.add('error');
        isFormValid = false;
      } else {
        serviceSelect.closest('.form-group').classList.remove('error');
      }

      // Message Validation
      if (!messageText.value.trim()) {
        messageText.closest('.form-group').classList.add('error');
        isFormValid = false;
      } else {
        messageText.closest('.form-group').classList.remove('error');
      }

      // Successful Submission UI Feedback
      if (isFormValid) {
        const submitButton = contactForm.querySelector('.btn-form');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Inquiry Sent!';
        submitButton.style.pointerEvents = 'none';
        submitButton.style.opacity = '0.7';
        contactForm.reset();

        setTimeout(() => {
          submitButton.textContent = originalText;
          submitButton.style.pointerEvents = '';
          submitButton.style.opacity = '';
        }, 3000);
      }
    });

    // Clear error classes on input
    contactForm.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('input', () => {
        field.closest('.form-group').classList.remove('error');
      });
      if (field.tagName === 'SELECT') {
        field.addEventListener('change', () => {
          field.closest('.form-group').classList.remove('error');
        });
      }
    });
  }

  // --- Back to Top Button ---
  const backToTopBtn = document.getElementById('backToTop');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
