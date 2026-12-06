const CONTACT_EMAIL = "your-email@example.com";
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  if (CONTACT_EMAIL === 'your-email@example.com') {
    document.getElementById('form-status').textContent = 'Please add your real contact email to CONTACT_EMAIL in script.js before using this form.';
    return;
  }
  const subject = encodeURIComponent(`Machine enquiry from ${form.get('business')}`);
  const body = encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\nBusiness/location: ${form.get('business')}\nLocation type: ${form.get('type')}\n\nOpportunity:\n${form.get('message')}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  document.getElementById('form-status').textContent = 'Your email app should now open with the enquiry prepared.';
});
