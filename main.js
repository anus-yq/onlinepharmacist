// OnlinePharmacist site interactions
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('customerName').value.trim();
    const message = document.getElementById('customerMessage').value.trim();
    if (!name || !message) return;
    const text = `Hello OnlinePharmacist, my name is ${name}. ${message}`;
    window.open(`https://wa.me/923222750127?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
}
