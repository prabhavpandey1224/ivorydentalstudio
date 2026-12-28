const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '✕' : '☰';
  });
}
const form = document.getElementById('appointmentForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = document.getElementById('formMessage');
    msg.textContent = 'Thanks — this demo is ready to connect to the clinic’s booking inbox. No information has been sent.';
    msg.classList.add('visible');
  });
}
const date = document.querySelector('input[type="date"]');
if (date) {
  const today = new Date();
  date.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) setTimeout(() => target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    }), 30);
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      if (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';
      }
    }
  });
});
