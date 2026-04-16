/* ============================================================
   HREDAYA EDUCAMY — Main JavaScript
   ============================================================ */

// ─── PAGE TRANSITION LOADER ─────────────────────────────────
window.addEventListener('load', () => {
  const transition = document.getElementById('page-transition');
  setTimeout(() => {
    transition.classList.add('hidden');
    // Start hero animations
    startCounters();
  }, 1600);
});

// ─── NAVIGATION ─────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.querySelectorAll('#nav-links a, .mobile-menu a');

// Scroll behaviour
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link highlighting
  updateActiveNavLink();
});

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY;
  sections.forEach(section => {
    const top = section.offsetTop - 90;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`#nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < bottom) {
        document.querySelectorAll('#nav-links a').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

// Hamburger toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── ANIMATED COUNTERS (Hero) ───────────────────────────────
function animateCounter(el, target, duration = 1800, suffix = '') {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(start);
  }, 16);
}

function startCounters() {
  animateCounter(document.getElementById('count-students'), 500);
  animateCounter(document.getElementById('count-success'), 90);
  animateCounter(document.getElementById('count-years'), 5);
  animateCounter(document.getElementById('count-toppers'), 45);
}

// ─── SCROLL REVEAL ANIMATIONS ───────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// ─── ANIMATED STAT COUNTERS (Results Section) ───────────────
const statCounterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      entry.target.dataset.animated = 'true';
      const target = parseInt(entry.target.dataset.count);
      animateCounter(entry.target, target, 1600);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number[data-count]').forEach(el => {
  statCounterObserver.observe(el);
});

// ─── FAQ ACCORDION ───────────────────────────────────────────
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

    // Toggle clicked
    if (!isOpen) {
      item.classList.add('open');
    }
  });
});

// ─── TESTIMONIALS CAROUSEL ───────────────────────────────────
const track = document.getElementById('testimonialTrack');
const cards = track ? Array.from(track.children) : [];
const dotsContainer = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentIndex = 0;
let slidesPerView = getSlidesPerView();
let autoSlideTimer;

function getSlidesPerView() {
  if (window.innerWidth < 768) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

function buildDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  const totalSlides = Math.ceil(cards.length / slidesPerView);
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

function updateCarousel() {
  if (!track) return;
  const totalSlides = Math.ceil(cards.length / slidesPerView);
  currentIndex = Math.max(0, Math.min(currentIndex, totalSlides - 1));

  const cardWidth = track.parentElement.offsetWidth;
  track.style.transform = `translateX(-${currentIndex * (cardWidth + 28)}px)`;

  // Update card widths
  cards.forEach(card => {
    card.style.flex = `0 0 calc(${100 / slidesPerView}% - ${28 * (slidesPerView - 1) / slidesPerView}px)`;
  });

  // Update dots
  document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentIndex);
  });

  // Disable buttons at ends
  if (prevBtn) prevBtn.style.opacity = currentIndex === 0 ? '0.4' : '1';
  if (nextBtn) nextBtn.style.opacity = currentIndex >= totalSlides - 1 ? '0.4' : '1';
}

function goToSlide(index) {
  currentIndex = index;
  updateCarousel();
  resetAutoSlide();
}

function nextSlide() {
  const totalSlides = Math.ceil(cards.length / slidesPerView);
  if (currentIndex < totalSlides - 1) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  updateCarousel();
}

function prevSlide() {
  const totalSlides = Math.ceil(cards.length / slidesPerView);
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = totalSlides - 1;
  }
  updateCarousel();
}

function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  autoSlideTimer = setInterval(nextSlide, 5000);
}

if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });

// Touch swipe support
let touchStartX = 0;
if (track) {
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
      resetAutoSlide();
    }
  });
}

window.addEventListener('resize', () => {
  const newSpv = getSlidesPerView();
  if (newSpv !== slidesPerView) {
    slidesPerView = newSpv;
    currentIndex = 0;
    buildDots();
    updateCarousel();
  }
});

// Init carousel
buildDots();
updateCarousel();
autoSlideTimer = setInterval(nextSlide, 5000);

// ─── STREAK CALENDAR ─────────────────────────────────────────
function buildStreakCalendar() {
  const container = document.getElementById('streakDays');
  if (!container) return;
  const today = new Date();
  const day = today.getDate();
  const daysInMonth = 16; // Show first 16 days for UI

  for (let i = 1; i <= daysInMonth; i++) {
    const div = document.createElement('div');
    div.className = 'streak-day';
    div.textContent = i;

    if (i === day) {
      div.classList.add('today');
    } else if (i < day) {
      // Random streak data for demo — 80% chance of completion for recent days
      const completed = i >= day - 18 ? Math.random() > 0.2 : Math.random() > 0.6;
      if (completed) div.classList.add('completed');
    }
    container.appendChild(div);
  }
}
buildStreakCalendar();

// ─── LOGIN MODAL ─────────────────────────────────────────────
const loginModal = document.getElementById('loginModal');

function openModal() {
  loginModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  loginModal.classList.remove('open');
  document.body.style.overflow = '';
}

function openDashboard() {
  const id = document.getElementById('studentId').value;
  const pass = document.getElementById('studentPassword').value;

  if (!id || !pass) {
    alert('Please enter your Student ID and Password.');
    return;
  }

  // UI Only — close modal and scroll to dashboard
  closeModal();
  const portal = document.getElementById('student-portal');
  if (portal) {
    const offset = navbar.offsetHeight;
    const top = portal.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

document.getElementById('openLoginBtn').addEventListener('click', e => {
  e.preventDefault();
  openModal();
});

const loginBtn2 = document.getElementById('openLoginBtn2');
if (loginBtn2) loginBtn2.addEventListener('click', openModal);

const loginBtnMobile = document.getElementById('openLoginBtnMobile');
if (loginBtnMobile) loginBtnMobile.addEventListener('click', e => {
  e.preventDefault();
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  openModal();
});

// Close modal on overlay click
loginModal.addEventListener('click', e => {
  if (e.target === loginModal) closeModal();
});

// Close modal on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ─── PROGRESS BAR ANIMATION ──────────────────────────────────
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const width = fill.style.width;
      fill.style.width = '0';
      setTimeout(() => { fill.style.width = width; }, 300);
      progressObserver.unobserve(fill);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.progress-bar-fill').forEach(bar => {
  progressObserver.observe(bar);
});

// ─── GALLERY LIGHTBOX (simple) ───────────────────────────────
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('.gallery-img');
    if (img && img.src && img.src !== window.location.href) {
      window.open(img.src, '_blank');
    }
  });
});

// ─── HERO PARALLAX ───────────────────────────────────────────
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (hero) {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      hero.style.backgroundPositionY = `${scrollY * 0.3}px`;
    }
  }
});

// ─── TYPING ANIMATION (tagline) ─────────────────────────────
const taglines = [
  'Building Strong Foundations for Future Toppers',
  'Expert Coaching for Class 9–12 & JEE',
  'Your Success is Our Mission',
  'Small Batches. Big Results.'
];
let taglineIndex = 0;
let charIndex = 0;
let isDeleting = false;

const subtitleEl = document.querySelector('.hero-subtitle');
if (subtitleEl) {
  function typeEffect() {
    const current = taglines[taglineIndex];
    if (!isDeleting) {
      subtitleEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
        return;
      }
    } else {
      subtitleEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        taglineIndex = (taglineIndex + 1) % taglines.length;
      }
    }
    setTimeout(typeEffect, isDeleting ? 35 : 55);
  }
  setTimeout(typeEffect, 2500);
}

// ─── SMOOTH HOVER TILT ON CARDS ─────────────────────────────
document.querySelectorAll('.course-card, .teacher-card, .pricing-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const tiltX = ((y - cy) / cy) * 3;
    const tiltY = ((cx - x) / cx) * 3;
    card.style.transform = `translateY(-8px) perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

console.log('%cHredaya Educamy 🎓', 'color:#3b82f6;font-size:2rem;font-weight:800;');
console.log('%cBuilding Strong Foundations for Future Toppers', 'color:#0ea5e9;font-size:1rem;');
