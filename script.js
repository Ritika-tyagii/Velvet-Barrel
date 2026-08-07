document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const SCROLL_THRESHOLD = 80;

  function updateNavbarState() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  }
  updateNavbarState();
  window.addEventListener('scroll', updateNavbarState, { passive: true });
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('.navbar__link').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const particlesContainer = document.getElementById('heroParticles');
  const PARTICLE_COUNT = 26;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const particle = document.createElement('span');
    particle.className = 'hero__particle';
    particle.style.setProperty('--size', `${Math.random() * 5 + 3}px`);
    particle.style.setProperty('--dur', `${Math.random() * 6 + 6}s`);
    particle.style.setProperty('--delay', `${Math.random() * 6}s`);
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particlesContainer.appendChild(particle);
  }

  
  const parallaxBottle = document.getElementById('parallaxBottle');
  const heroSection = document.querySelector('.hero');

  function updateParallax() {
    if (!parallaxBottle || !heroSection) return;
    const heroHeight = heroSection.offsetHeight;
    const scrollRatio = Math.min(window.scrollY / heroHeight, 1);
    parallaxBottle.style.transform = `translateY(${scrollRatio * 60}px) scale(${1 - scrollRatio * 0.06})`;
  }
  updateParallax();
  window.addEventListener('scroll', updateParallax, { passive: true });
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));


  const floatingCta = document.getElementById('floatingCta');

  function updateFloatingCta() {
    if (window.scrollY > heroSection.offsetHeight * 0.6) {
      floatingCta.classList.add('is-visible');
    } else {
      floatingCta.classList.remove('is-visible');
    }
  }
  updateFloatingCta();
  window.addEventListener('scroll', updateFloatingCta, { passive: true });

 
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterMessage = document.getElementById('newsletterMessage');
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();

    if (!EMAIL_REGEX.test(email)) {
      newsletterMessage.textContent = 'Please enter a valid email address.';
      newsletterMessage.style.color = '#e37b7b';
      return;
    }

    newsletterMessage.textContent = `Welcome to the Velvet Circle, ${email}!`;
    newsletterMessage.style.color = '#E4C88A';
    newsletterForm.reset();
  });

 
  document.querySelectorAll('.product-card__cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const icon = btn.querySelector('i');
      btn.classList.add('is-added');
      icon.className = 'fa-solid fa-check';

      setTimeout(() => {
        btn.classList.remove('is-added');
        icon.className = 'fa-solid fa-cart-plus';
      }, 1400);
    });
  });

 
  document.getElementById('year').textContent = new Date().getFullYear();

});
