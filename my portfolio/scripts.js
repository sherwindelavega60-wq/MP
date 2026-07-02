document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     Loading Screen
     ========================================== */
  const loader = document.getElementById('loader');

  function hideLoader() {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }

  window.addEventListener('load', hideLoader);
  setTimeout(hideLoader, 1800);

  /* ==========================================
     Scroll Progress Bar
     ========================================== */
  const progressBar = document.getElementById('scrollProgress');

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  });

  /* ==========================================
     Navbar Scroll Effect
     ========================================== */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.pageYOffset > 60);
  });

  /* ==========================================
     Mobile Hamburger Menu
     ========================================== */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const mobileOverlay = document.getElementById('mobileOverlay');

  function openMenu() {
    hamburger.classList.add('active');
    navLinks.classList.add('open');
    mobileOverlay.classList.add('visible');
    document.body.classList.add('no-scroll');
    hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    mobileOverlay.classList.remove('visible');
    document.body.classList.remove('no-scroll');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileOverlay.addEventListener('click', closeMenu);

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* Close menu on resize to desktop */
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navLinks.classList.contains('open')) {
      closeMenu();
    }
  });

  /* ==========================================
     Active Section Highlighting
     ========================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinkItems = document.querySelectorAll('.nav-link');

  function highlightActiveSection() {
    const scrollPos = window.pageYOffset + 120;
    let current = 'hero';

    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        current = section.getAttribute('id');
      }
    });

    navLinkItems.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', highlightActiveSection, { passive: true });
  highlightActiveSection();

  /* ==========================================
     Typing Animation
     ========================================== */
  const typedElement = document.getElementById('typedText');
  if (typedElement) {
    const phrases = [
      'Software Developer',
      'Web Developer',
      'Problem Solver',
      'Code Artisan'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeTimeout;

    function typeEffect() {
      const currentPhrase = phrases[phraseIndex];
      const visibleText = currentPhrase.substring(0, charIndex);

      typedElement.textContent = visibleText;

      if (!isDeleting) {
        if (charIndex < currentPhrase.length) {
          charIndex++;
          typeTimeout = setTimeout(typeEffect, 60 + Math.random() * 40);
        } else {
          isDeleting = true;
          typeTimeout = setTimeout(typeEffect, 2000);
        }
      } else {
        if (charIndex > 0) {
          charIndex--;
          typeTimeout = setTimeout(typeEffect, 30 + Math.random() * 20);
        } else {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          typeTimeout = setTimeout(typeEffect, 400);
        }
      }
    }

    typeEffect();
  }

  /* ==========================================
     Hero Image Slideshow
     ========================================== */
  const slides = document.querySelectorAll('.slide');
  const indicators = document.querySelectorAll('#showcaseIndicators button');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    indicators.forEach((btn, i) => {
      btn.classList.toggle('active', i === index);
      btn.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });
    slides[index].classList.add('active');
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  if (slides.length > 0) {
    showSlide(0);
    slideInterval = setInterval(nextSlide, 3000);

    /* Pause on hover */
    const showcase = document.getElementById('imageShowcase');
    if (showcase) {
      showcase.addEventListener('mouseenter', () => clearInterval(slideInterval));
      showcase.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 3000);
      });
    }
  }

  /* ==========================================
     Animated Counters
     ========================================== */
  const counters = document.querySelectorAll('.stat-number');
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        counter.textContent = current + '+';

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target + '+';
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  /* ==========================================
     Skill Bar & Percentage Animation
     ========================================== */
  let skillBarsAnimated = false;

  function animateSkillBars() {
    if (skillBarsAnimated) return;
    skillBarsAnimated = true;

    document.querySelectorAll('.skill-fill').forEach(bar => {
      const width = parseInt(bar.getAttribute('data-width'));
      bar.style.width = width + '%';
    });

    document.querySelectorAll('.skill-percent').forEach(pct => {
      const target = parseInt(pct.getAttribute('data-target'));
      if (target) {
        const duration = 1200;
        const startTime = performance.now();

        function updatePct(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          pct.textContent = current + '%';
          if (progress < 1) {
            requestAnimationFrame(updatePct);
          } else {
            pct.textContent = target + '%';
          }
        }

        requestAnimationFrame(updatePct);
      }
    });
  }

  /* ==========================================
     Scroll Reveal Animations
     ========================================== */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        /* Trigger counters */
        if (entry.target.classList.contains('about-stats') && !countersAnimated) {
          animateCounters();
        }
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ==========================================
     Skill Bars Observer (separate)
     ========================================== */
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkillBars();
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.skill-category').forEach(el => skillObserver.observe(el));

  /* Pre-check for visible elements on load */
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('visible');
      }
    });
  }, 200);

  /* ==========================================
     Review Carousel
     ========================================== */
  const track = document.getElementById('carouselTrack');
  const cards = track ? track.querySelectorAll('.review-card') : [];
  const dotsContainer = document.getElementById('carouselDots');
  let currentReview = 0;
  let carouselInterval;

  function createDots() {
    if (!dotsContainer || cards.length === 0) return;
    dotsContainer.innerHTML = '';
    cards.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-label', `Go to review ${i + 1}`);
      btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      if (i === 0) btn.classList.add('active');
      btn.addEventListener('click', () => goToReview(i));
      dotsContainer.appendChild(btn);
    });
  }

  function goToReview(index) {
    if (!track || cards.length === 0) return;
    currentReview = index;
    track.style.transform = `translateX(-${index * 100}%)`;

    if (dotsContainer) {
      dotsContainer.querySelectorAll('button').forEach((btn, i) => {
        btn.classList.toggle('active', i === index);
        btn.setAttribute('aria-selected', i === index ? 'true' : 'false');
      });
    }
  }

  function nextReview() {
    if (cards.length === 0) return;
    goToReview((currentReview + 1) % cards.length);
  }

  function startCarousel() {
    stopCarousel();
    if (cards.length > 1) {
      carouselInterval = setInterval(nextReview, 3000);
    }
  }

  function stopCarousel() {
    if (carouselInterval) {
      clearInterval(carouselInterval);
      carouselInterval = null;
    }
  }

  if (cards.length > 0) {
    createDots();
    goToReview(0);
    startCarousel();

    const container = document.querySelector('.carousel-container');
    if (container) {
      container.addEventListener('mouseenter', stopCarousel);
      container.addEventListener('mouseleave', startCarousel);
      container.addEventListener('touchstart', stopCarousel, { passive: true });
      container.addEventListener('touchend', startCarousel);
    }
  }

  /* ==========================================
     Back to Top
     ========================================== */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.pageYOffset > 400);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ==========================================
     Smooth Scroll for Anchor Links
     ========================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 10;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ==========================================
     Contact Form with Validation
     ========================================== */
  const form = document.getElementById('contactForm');

  if (form) {
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    function showError(input, message) {
      const error = input.parentElement.querySelector('.form-error');
      input.classList.add('error');
      if (error) {
        error.textContent = message;
        error.classList.add('visible');
      }
    }

    function clearError(input) {
      const error = input.parentElement.querySelector('.form-error');
      input.classList.remove('error');
      if (error) {
        error.textContent = '';
        error.classList.remove('visible');
      }
    }

    function validateField(input) {
      const value = input.value.trim();
      const name = input.getAttribute('name');

      if (!value) {
        showError(input, 'This field is required');
        return false;
      }

      if (name === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          showError(input, 'Please enter a valid email address');
          return false;
        }
      }

      if (name === 'fullName' && value.length < 2) {
        showError(input, 'Name must be at least 2 characters');
        return false;
      }

      if (name === 'message' && value.length < 10) {
        showError(input, 'Message must be at least 10 characters');
        return false;
      }

      clearError(input);
      return true;
    }

    /* Clear errors on input */
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
      if (input) {
        input.addEventListener('input', () => {
          if (input.classList.contains('error')) {
            validateField(input);
          }
        });
        input.addEventListener('blur', () => validateField(input));
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const isValid = [
        validateField(nameInput),
        validateField(emailInput),
        validateField(subjectInput),
        validateField(messageInput)
      ].every(Boolean);

      if (!isValid) return;

      const btn = form.querySelector('.btn-submit');
      const originalHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin btn-icon"></i>';

      try {
        const formData = new FormData(form);
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          btn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check btn-icon"></i>';
          btn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
          form.reset();
          [nameInput, emailInput, subjectInput, messageInput].forEach(inp => clearError(inp));
        } else {
          btn.innerHTML = '<span>Failed to send</span> <i class="fas fa-times btn-icon"></i>';
          btn.style.background = 'linear-gradient(135deg, #EF4444, #DC2626)';
        }
      } catch {
        btn.innerHTML = '<span>Failed to send</span> <i class="fas fa-times btn-icon"></i>';
        btn.style.background = 'linear-gradient(135deg, #EF4444, #DC2626)';
      }

      setTimeout(() => {
        btn.innerHTML = originalHtml;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    });
  }

});
