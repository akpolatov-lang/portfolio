const menuToggle = document.querySelector('#menu-toggle');
const menu = document.querySelector('#main-menu');
const mobile = window.matchMedia('(max-width: 48rem)');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menu.hidden = mobile.matches && !open;
}

function syncMenu() {
  const focusWasInMenu = menu.contains(document.activeElement);
  const focusWasOnToggle = document.activeElement === menuToggle;
  menuToggle.hidden = !mobile.matches;
  setMenuOpen(false);

  if (mobile.matches && focusWasInMenu) menuToggle.focus();
  if (!mobile.matches && focusWasOnToggle) menu.querySelector('a').focus();
}

menuToggle.addEventListener('click', () => setMenuOpen(menu.hidden));
mobile.addEventListener('change', syncMenu);
syncMenu();

menu.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !mobile.matches || event.defaultPrevented ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  const heading = document.getElementById(link.hash.slice(1))?.querySelector('h1, h2');
  setMenuOpen(false);
  if (heading) {
    heading.tabIndex = -1;
    requestAnimationFrame(() => heading.focus({ preventScroll: true }));
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && !menu.hidden) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');
const contactError = document.querySelector('#contact-error');

const requiredMessages = {
  name: 'Ismingizni kiriting.',
  email: 'Email manzilingizni kiriting.',
  message: 'Xabaringizni yozing.'
};

contactForm.addEventListener('invalid', (event) => {
  event.preventDefault();
  const field = event.target;
  if (field !== contactForm.querySelector(':invalid')) return;

  contactStatus.textContent = '';
  contactError.textContent = field.validity.typeMismatch
    ? 'Email manzilini to‘g‘ri kiriting.'
    : requiredMessages[field.name];
  field.focus();
}, true);

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  contactForm.reset();
  contactError.textContent = '';
  contactStatus.textContent = 'Rahmat!';
  contactStatus.focus();
});

contactForm.addEventListener('input', () => {
  contactError.textContent = '';
  contactStatus.textContent = '';
});

contactForm.hidden = false;
