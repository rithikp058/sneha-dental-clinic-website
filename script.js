/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    scrollTopBtn.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== HAMBURGER MENU ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ===== ANIMATED COUNTERS ===== */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      entry.target.dataset.animated = 'true';
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(counter => {
  counterObserver.observe(counter);
});

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, entry.target.dataset.delay || 0);
    }
  });
}, { threshold: 0.1 });

// Add reveal class to sections
const revealTargets = [
  '.why-card', '.service-card', '.transform-card',
  '.testimonial-card', '.gallery-item', '.about-content',
  '.doctor-card', '.stat-box', '.contact-info-card',
  '.appointment-form-card', '.feature-item'
];

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    el.dataset.delay = (i % 4) * 100;
    revealObserver.observe(el);
  });
});

/* ===== TESTIMONIAL CAROUSEL ===== */
const track = document.getElementById('testimonialTrack');
const dotsContainer = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentSlide = 0;
let slidesPerView = 3;
let autoplayTimer;

function getSlidesPerView() {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function getSlideCount() {
  return track ? track.children.length : 0;
}

function getMaxSlide() {
  return Math.max(0, getSlideCount() - slidesPerView);
}

function updateCarousel() {
  if (!track) return;
  slidesPerView = getSlidesPerView();
  const cards = track.querySelectorAll('.testimonial-card');
  const cardWidth = cards[0] ? cards[0].offsetWidth + 24 : 0;
  track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
  updateDots();
}

function updateDots() {
  if (!dotsContainer) return;
  const maxSlide = getMaxSlide();
  dotsContainer.innerHTML = '';
  for (let i = 0; i <= maxSlide; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === currentSlide ? ' active' : '');
    dot.addEventListener('click', () => { currentSlide = i; updateCarousel(); });
    dotsContainer.appendChild(dot);
  }
}

function nextSlide() {
  const maxSlide = getMaxSlide();
  currentSlide = currentSlide >= maxSlide ? 0 : currentSlide + 1;
  updateCarousel();
}

function prevSlide() {
  const maxSlide = getMaxSlide();
  currentSlide = currentSlide <= 0 ? maxSlide : currentSlide - 1;
  updateCarousel();
}

if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoplay(); });
if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoplay(); });

function startAutoplay() {
  autoplayTimer = setInterval(nextSlide, 4000);
}

function resetAutoplay() {
  clearInterval(autoplayTimer);
  startAutoplay();
}

window.addEventListener('resize', updateCarousel);
window.addEventListener('load', () => { updateCarousel(); startAutoplay(); });

/* ===== TRANSFORMATION TABS ===== */
const tabData = {
  smile: [
    { title: 'Complete Smile Makeover', desc: 'Veneers + Whitening + Contouring' },
    { title: 'Smile Restoration', desc: 'Crowns + Bridges + Implants' },
    { title: 'Full Mouth Rehabilitation', desc: 'Implants + Crowns + Gum Treatment' }
  ],
  whitening: [
    { title: 'Professional Whitening', desc: '8 Shades Lighter in 1 Session' },
    { title: 'Laser Whitening', desc: 'Advanced Laser Bleaching Treatment' },
    { title: 'Home Whitening Kit', desc: 'Custom Tray + Professional Gel' }
  ],
  braces: [
    { title: 'Metal Braces Case', desc: 'Severe Crowding Corrected in 18 Months' },
    { title: 'Ceramic Braces', desc: 'Discreet Alignment Treatment' },
    { title: 'Clear Aligners', desc: 'Invisible Teeth Straightening' }
  ],
  rct: [
    { title: 'Molar Root Canal', desc: 'Saved Natural Tooth, Pain-Free' },
    { title: 'Front Tooth RCT', desc: 'Infection Cleared, Crown Placed' },
    { title: 'Re-treatment Case', desc: 'Failed RCT Successfully Retreated' }
  ]
};

function renderTransformCards(tab) {
  const grid = document.getElementById('transformGrid');
  if (!grid) return;
  const data = tabData[tab] || tabData.smile;
  grid.innerHTML = data.map(item => `
    <div class="transform-card reveal">
      <div class="ba-container">
        <div class="ba-before"><span class="ba-label">Before</span><div class="ba-img-placeholder before-img"><i class="fas fa-tooth"></i></div></div>
        <div class="ba-divider"><i class="fas fa-arrows-alt-h"></i></div>
        <div class="ba-after"><span class="ba-label">After</span><div class="ba-img-placeholder after-img"><i class="fas fa-smile-beam"></i></div></div>
      </div>
      <div class="transform-info"><h4>${item.title}</h4><p>${item.desc}</p></div>
    </div>
  `).join('');

  // Re-observe new cards
  grid.querySelectorAll('.reveal').forEach((el, i) => {
    el.dataset.delay = i * 100;
    revealObserver.observe(el);
  });
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTransformCards(btn.dataset.tab);
  });
});

/* ===== LIGHTBOX ===== */
const galleryLabels = ['Modern Clinic Interior', 'Treatment Room', 'Dr. Madhavi Mahender', 'Patient Waiting Area', 'Sterilization Unit', 'Digital X-Ray Room'];
const galleryIcons = ['fa-clinic-medical', 'fa-chair', 'fa-user-md', 'fa-couch', 'fa-shield-alt', 'fa-x-ray'];
const galleryImages = ['assets/clinic-interior.jpg', 'assets/clinic-room.jpg', 'assets/doctor.jpg', null, null, null];

function openLightbox(index) {
  const lightbox = document.getElementById('lightbox');
  const content = document.getElementById('lightboxContent');
  if (!lightbox || !content) return;
  const img = galleryImages[index];
  content.innerHTML = img
    ? `<div class="lightbox-img-wrap">
        <img src="${img}" alt="${galleryLabels[index]}" style="max-width:100%;max-height:80vh;border-radius:16px;display:block;object-fit:contain;" />
        <p style="text-align:center;margin-top:12px;font-size:0.9rem;font-weight:600;color:#1A2B49;">${galleryLabels[index]}</p>
       </div>`
    : `<div style="text-align:center;padding:20px;">
        <i class="fas ${galleryIcons[index]}" style="font-size:4rem;color:#1A2B49;opacity:0.3;margin-bottom:16px;display:block;"></i>
        <p style="font-size:1.2rem;font-weight:700;color:#1A2B49;margin-bottom:8px;">${galleryLabels[index]}</p>
        <p style="font-size:0.85rem;color:#5A6A7E;">Sneha Dental Clinic – Vivekananda Nagar, Hyderabad</p>
       </div>`;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

/* ===== APPOINTMENT FORM ===== */
function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Booking...';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled = false;
    e.target.reset();
    showToast();
  }, 1500);
}

function showToast() {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navAnchors.forEach(a => {
    a.classList.remove('active-link');
    if (a.getAttribute('href') === '#' + current) {
      a.classList.add('active-link');
    }
  });
});

/* ===== SET MIN DATE FOR APPOINTMENT ===== */
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}
