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
window.matchMedia('(max-width: 810px)').addEventListener('change', () => setMenuOpen(false));

function updateNavigation() {
  const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  const marker = navHeader.offsetHeight + window.innerHeight * .24;
  let current = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= marker || nearBottom) current = index;
  });
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

updateNavigation();
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);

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
