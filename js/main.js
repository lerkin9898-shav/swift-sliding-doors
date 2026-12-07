/* ===========================
   SWIFT SLIDING DOORS
   main.js
=========================== */

// === AOS ===
AOS.init({
  duration: 800,
  offset: 70,
  once: true,
  easing: 'ease-out-cubic'
});

// === NAVBAR SCROLL ===
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = scrollY;
}, { passive: true });

// === MOBILE MENU ===
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu   = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('active');
  mobileMenuBtn.classList.toggle('open', isOpen);
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    mobileMenuBtn.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  });
});

// === COUNTER ANIMATION ===
function animateCounter(el) {
  const target   = parseInt(el.getAttribute('data-count'), 10);
  const duration = 2200;
  const start    = performance.now();

  function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 4);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  }

  requestAnimationFrame(step);
}

let countersTriggered = false;
const statsSection = document.getElementById('stats');

if (statsSection) {
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !countersTriggered) {
      countersTriggered = true;
      document.querySelectorAll('.stat-number').forEach(animateCounter);
    }
  }, { threshold: 0.3 }).observe(statsSection);
}

// === GSAP HERO + SCROLL TRIGGER ===
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Hero parallax
  gsap.to('.hero-bg', {
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5
    },
    y: 120,
    ease: 'none'
  });

  // Service cards stagger on scroll
  gsap.from('.service-card', {
    scrollTrigger: {
      trigger: '#services',
      start: 'top 80%',
    },
    y: 40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.08,
    ease: 'power2.out',
    clearProps: 'all'
  });
}

// === PARTICLES ===
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = window.innerWidth < 768 ? 10 : 22;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3.5 + 1;
    Object.assign(p.style, {
      position: 'absolute',
      width:  size + 'px',
      height: size + 'px',
      background: `rgba(204,0,0,${(Math.random() * 0.45 + 0.1).toFixed(2)})`,
      borderRadius: '50%',
      left: (Math.random() * 100) + '%',
      top:  (Math.random() * 100) + '%',
      animation: `floatParticle ${(Math.random() * 12 + 10).toFixed(1)}s infinite ease-in-out`,
      animationDelay: `${(Math.random() * -12).toFixed(1)}s`,
      pointerEvents: 'none'
    });
    container.appendChild(p);
  }
})();

// === CONTACT FORM ===
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('button[type="submit"]');
    const icon = btn.querySelector('i');
    const originalHtml = btn.innerHTML;

    icon.className = 'fa fa-check';
    btn.innerHTML = btn.innerHTML.replace('Send Message', 'Message Sent!');
    btn.style.background = 'linear-gradient(135deg, #25D366, #128C7E)';
    btn.style.boxShadow = '0 4px 20px rgba(37,211,102,0.4)';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = originalHtml;
      btn.style.background = '';
      btn.style.boxShadow = '';
      btn.disabled = false;
      contactForm.reset();
    }, 3500);
  });
}

// === SMOOTH SCROLL ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = navbar ? navbar.offsetHeight + 10 : 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// === STICKY CTA ===
const stickyCta = document.getElementById('stickyCta');
if (stickyCta) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      stickyCta.classList.add('visible');
    } else {
      stickyCta.classList.remove('visible');
    }
  }, { passive: true });
}

// === ACTIVE NAV LINK ON SCROLL ===
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function setActiveLink() {
  const scrollPos = window.scrollY + 120;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${section.id}"]`);
      if (active) active.style.color = '#FF2222';
    }
  });
}

window.addEventListener('scroll', setActiveLink, { passive: true });
