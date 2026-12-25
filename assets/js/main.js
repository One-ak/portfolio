const navMenu = document.getElementById('myNavMenu');
const navToggle = document.getElementById('navMenuToggle');
const navHeader = document.getElementById('header');
const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');
const links = [...navMenu.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));

function setMenuOpen(open) {
  navMenu.classList.toggle('responsive', open);
  navToggle.setAttribute('aria-expanded', String(open));
  const icon = navToggle.querySelector('i');
  icon.classList.toggle('uil-bars', !open);
  icon.classList.toggle('uil-times', open);
  navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
}

navToggle.addEventListener('click', () => setMenuOpen(!navMenu.classList.contains('responsive')));
document.addEventListener('click', event => {
  if (!navToggle.contains(event.target)) setMenuOpen(false);
});
document.addEventListener('focusin', event => {
  if (!navHeader.contains(event.target)) setMenuOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navMenu.classList.contains('responsive')) {
    setMenuOpen(false);
    navToggle.focus();
  }
});
window.matchMedia('(max-width: 900px)').addEventListener('change', () => setMenuOpen(false));

function updateNavigation() {
  navHeader.classList.toggle('header-scrolled', window.scrollY > 50);
  const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  const marker = navHeader.offsetHeight + window.innerHeight * .24;
  let current = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= marker || nearBottom) current = index;
  });
  links.forEach((link, index) => {
    link.classList.toggle('active-link', index === current);
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

updateNavigation();
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);

// Keep the complete first title visible on first paint and with reduced motion.
const typedTarget = document.querySelector('.typedText');
const article = document.querySelector('.article');
const roles = [typedTarget.textContent, 'AI Tools Expert', 'Java Developer'];
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let timer;
function cycleRoles() {
  window.clearTimeout(timer);
  let index = 0;
  article.textContent = 'a';
  typedTarget.textContent = roles[0];
  if (motion.matches) return;

  function tick(deleting) {
    const length = typedTarget.textContent.length;
    if (deleting && !length) {
      index = (index + 1) % roles.length;
      article.textContent = index === 1 ? 'an' : 'a';
      deleting = false;
    }
    const next = deleting ? length - 1 : length + 1;
    typedTarget.textContent = roles[index].slice(0, next);
    const complete = next === roles[index].length;
    timer = window.setTimeout(() => tick(complete || deleting), complete ? 2600 : deleting ? 42 : 76);
  }
  timer = window.setTimeout(() => tick(true), 3200);
}
cycleRoles();
motion.addEventListener('change', cycleRoles);

function setFormStatus(message, type) {
  if (!contactStatus) return;
  contactStatus.textContent = message;
  contactStatus.className = 'form-status';
  if (type) contactStatus.classList.add(type);
}

function markInvalid(element, isInvalid) {
  element?.setAttribute('aria-invalid', String(isInvalid));
  element?.classList.toggle('input-error', isInvalid);
}

function buildMailtoLink(name, email, message) {
  const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  return `mailto:anshpratapsingh333@gmail.com?subject=${subject}&body=${body}`;
}

function sendEmail(event) {
  event?.preventDefault();

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');

  const name = nameInput?.value.trim() || '';
  const email = emailInput?.value.trim() || '';
  const message = messageInput?.value.trim() || '';

  markInvalid(nameInput, !name || name.length < 2);
  markInvalid(emailInput, !emailInput?.checkValidity());
  markInvalid(messageInput, !message || message.length < 10);

  if (!name || name.length < 2 || !emailInput?.checkValidity() || !message || message.length < 10) {
    setFormStatus('Please enter your name, a valid email, and a message of at least 10 characters.', 'error');
    return;
  }

  setFormStatus('Opening your email app with a prepared draft.', 'success');
  window.location.href = buildMailtoLink(name, email, message);
}

contactForm.addEventListener('submit', sendEmail);
document.getElementById('copyright-year').textContent = String(new Date().getFullYear());

function prepareReveal(selector, direction) {
  document.querySelectorAll(selector).forEach((element) => {
    element.classList.add('reveal-ready', `reveal-${direction}`);
  });
}

prepareReveal('.featured-text-card, .featured-name, .featured-text-info, .featured-text-btn, .social_icons, .featured-image, .project-card, .experience-card, .top-header', 'up');
prepareReveal('.about-info, .contact-info', 'left');
prepareReveal('.skills-box, .form-control', 'right');

const revealTargets = document.querySelectorAll('.reveal-ready');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('reveal-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16 });

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('reveal-visible'));
}
