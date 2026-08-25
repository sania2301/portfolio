/* ============================================================
   SANIA TARIQ PORTFOLIO — MAIN.JS
   ============================================================ */

// Typing Animation
const typedEl = document.getElementById('typed-text');
const words = [
  'Software Engineering Student',
  'Android Developer',
  'Java & Python Programmer',
  'Database Enthusiast'
];
let wordIndex = 0, charIndex = 0, isDeleting = false;

function type() {
  if (!typedEl) return;
  const w = words[wordIndex];
  typedEl.textContent = isDeleting ? w.slice(0, charIndex - 1) : w.slice(0, charIndex + 1);
  isDeleting ? charIndex-- : charIndex++;
  if (!isDeleting && charIndex === w.length) { isDeleting = true; setTimeout(type, 1800); return; }
  if (isDeleting && charIndex === 0) { isDeleting = false; wordIndex = (wordIndex + 1) % words.length; }
  setTimeout(type, isDeleting ? 60 : 100);
}
document.addEventListener('DOMContentLoaded', () => setTimeout(type, 800));

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function onScroll() {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
  let current = '';
  const navHeight = navbar ? navbar.offsetHeight : 0;
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - navHeight - 80) current = s.id; });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) scrollBtn.classList.toggle('visible', window.scrollY > 400);
  animateSkillsOnScroll();
}
window.addEventListener('scroll', onScroll, { passive: true });

// Form Submission -> Direct WhatsApp Redirection
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('senderName')?.value.trim() || 'Visitor';
    const email = document.getElementById('senderEmail')?.value.trim() || 'Not Provided';
    const phone = document.getElementById('senderPhone')?.value.trim() || 'N/A';
    const subject = document.getElementById('msgSubject')?.value.trim() || 'Portfolio Inquiry';
    const message = document.getElementById('senderMessage')?.value.trim() || '';

    // Sania's WhatsApp Number
    const whatsappNumber = '923432110216';

    // Formatted WhatsApp Message
    const formattedText = 
      `*New Portfolio Inquiry*\n\n` +
      `👤 *Name:* ${name}\n` +
      `📧 *Email:* ${email}\n` +
      `📞 *Phone:* ${phone}\n` +
      `📌 *Subject:* ${subject}\n\n` +
      `💬 *Message:*\n${message}`;

    // Open WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formattedText)}`;
    window.open(whatsappURL, '_blank');
  });
}

// Video Popup Modal Functions
function openVideoModal(videoSrc) {
  const modal = document.getElementById('videoModal');
  const videoPlayer = document.getElementById('modalVideoPlayer');
  
  if (modal && videoPlayer) {
    videoPlayer.src = videoSrc;
    modal.style.display = 'flex';
    videoPlayer.play();
  }
}

function closeVideoModal(event) {
  const modal = document.getElementById('videoModal');
  const videoPlayer = document.getElementById('modalVideoPlayer');
  
  if (!event || event.target.id === 'videoModal' || event.target.classList.contains('close-btn')) {
    if (modal && videoPlayer) {
      videoPlayer.pause();
      videoPlayer.src = '';
      modal.style.display = 'none';
    }
  }
}

// Mobile Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navList = document.querySelector('.nav-links');
if (hamburger && navList) {
  hamburger.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });
}
navLinks.forEach(l => l.addEventListener('click', () => {
  if (navList) navList.classList.remove('open');
  if (hamburger) {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  }
}));

// Animated Skills Progress Bar
let skillsAnimated = false;
function animateSkillsOnScroll() {
  if (skillsAnimated) return;
  const sec = document.getElementById('skills');
  if (sec && sec.getBoundingClientRect().top < window.innerHeight - 100) {
    skillsAnimated = true;
    document.querySelectorAll('.skill-fill').forEach(f => f.style.width = f.getAttribute('data-width') + '%');
  }
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const id = this.getAttribute('href');
    if (id === '#') return;
    const t = document.querySelector(id);
    if (t) {
      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 0;
      window.scrollTo({ top: t.offsetTop - navHeight, behavior: 'smooth' });
    }
  });
});

// Scroll Reveal
const revealEls = document.querySelectorAll('.journey-card,.skill-item,.project-card,.cert-card,.about-container,.home-content,.home-img');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      setTimeout(() => { e.target.style.transform = ''; }, 650);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => {
  el.style.opacity = '0'; 
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

onScroll();