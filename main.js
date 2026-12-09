// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Dynamic copyright year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Inquiry form handler (works for static GitHub Pages; can be wired to Formspree/Web3Forms/etc.)
const quoteForm = document.getElementById('quoteForm');
const formStatus = document.getElementById('formStatus');

if (quoteForm && formStatus) {
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('name');
    const senderName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'there';

    formStatus.textContent =
      `Thank you, ${senderName}. Your inquiry has been prepared. Connect this form to Formspree, Web3Forms, or your preferred email endpoint to receive submissions live.`;
    quoteForm.reset();
  });
}
