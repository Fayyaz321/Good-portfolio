indow.addEventListener('DOMContentLoaded', function () {
  const photo = document.getElementById('heroPhoto');
  const fallback = document.getElementById('photoFallback');

  if (photo) {
    photo.onerror = function () {
      photo.style.display = 'none';
      fallback.style.display = 'flex';
    };
  }
});

// ── MOBILE MENU ──
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', function () {
  mobileMenu.classList.toggle('open');
  menuBtn.textContent = mobileMenu.classList.contains('open') ? '✕' : '☰';
});

function closeMenu() {
  mobileMenu.classList.remove('open');
  menuBtn.textContent = '☰';
}

// Close menu on outside click
document.addEventListener('click', function (e) {
  if (!mobileMenu.contains(e.target) && e.target !== menuBtn) {
    mobileMenu.classList.remove('open');
    menuBtn.textContent = '☰';
  }
});

// ── SKILL BAR ANIMATION ──
const skillBars = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(function (bar) {
  skillObserver.observe(bar);
});

// ── SCROLL ANIMATIONS ──
const animateSections = document.querySelectorAll('.skill-card, .project-card, .cert-card, .contact-item');

const sectionObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry, index) {
    if (entry.isIntersecting) {
      setTimeout(function () {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, index * 60);
    }
  });
}, { threshold: 0.1 });

animateSections.forEach(function (el) {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  sectionObserver.observe(el);
});

// ── STICKY NAV STYLE ──
window.addEventListener('scroll', function () {
  const nav = document.querySelector('.nav');
  if (window.scrollY > 60) {
    nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// ── ACTIVE NAV LINK ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function () {
  let current = '';
  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(function (link) {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--accent)';
    }
  });
});

// ── WHATSAPP CONTACT FORM ──
function sendMessage() {
  const name = document.getElementById('nameInput').value.trim();
  const email = document.getElementById('emailInput').value.trim();
  const msg = document.getElementById('msgInput').value.trim();

  if (!name || !msg) {
    alert('Please enter your name and message.');
    return;
  }

  const text = `Hello Fayyaz!\n\nName: ${name}\nEmail: ${email || 'Not provided'}\n\nMessage:\n${msg}`;
  const encoded = encodeURIComponent(text);
  window.open('https://wa.me/923452291320?text=' + encoded, '_blank');
}

// ── SMOOTH SCROLL FOR ALL ANCHOR LINKS ──
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── TYPING EFFECT IN HERO (optional enhancement) ──
const roles = ['Web Developer', 'HTML/CSS Expert', 'JavaScript Coder', 'Python Developer'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleEl = document.querySelector('.role');

function typeRole() {
  if (!roleEl) return;
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  roleEl.textContent = currentRole.substring(0, charIndex);

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === currentRole.length) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(typeRole, speed);
}

// Start typing after hero loads
setTimeout(typeRole, 1500);

// ── STATS COUNTER ANIMATION ──
const statNums = document.querySelectorAll('.stat-num');

const countObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.textContent);
      const suffix = el.textContent.replace(/[0-9]/g, '');

      if (isNaN(target)) return;

      let count = 0;
      const step = target / 40;
      const interval = setInterval(function () {
        count += step;
        if (count >= target) {
          count = target;
          clearInterval(interval);
        }
        el.textContent = Math.floor(count) + suffix;
      }, 40);

      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(function (el) {
  countObserver.observe(el);
});
