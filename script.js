const FORM_ENDPOINT = "https://formsubmit.co/ajax/jiwanjyotibanerjee@gmail.com";

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const target = entry.target;
    const end = Number(target.dataset.count || 0);
    const start = performance.now();
    const duration = 1000;
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      target.textContent = String(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
    counterObserver.unobserve(target);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach((item) => counterObserver.observe(item));

document.querySelectorAll('[data-track]').forEach((link) => link.addEventListener('click', () => {
  if (typeof window.gtag === 'function') window.gtag('event', 'cta_click', { label: link.dataset.track });
}));
document.querySelectorAll('[data-service]').forEach((link) => link.addEventListener('click', () => {
  const goal = document.querySelector('[name="goal"]');
  if (goal) goal.dataset.serviceInterest = link.dataset.service;
}));

const form = document.querySelector('#contact-form');
const status = document.querySelector('.form-status');
form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  status.className = 'form-status';
  if (!form.checkValidity()) {
    form.reportValidity();
    status.textContent = 'Please complete the required fields.';
    status.classList.add('error');
    return;
  }
  const data = Object.fromEntries(new FormData(form).entries());
  if (FORM_ENDPOINT) {
    try {
      data._subject = `New growth conversation — ${data.company || data.name}`;
      data._template = 'table';
      const response = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      status.textContent = 'Thanks — your message has been sent to Jiwanjyoti’s Gmail inbox. I’ll be in touch soon.';
      status.classList.add('success');
    } catch (error) {
      status.textContent = 'Something went wrong. Please email jiwanjyotibanerjee@gmail.com directly.';
      status.classList.add('error');
    }
    return;
  }
  const subject = encodeURIComponent(`Growth conversation — ${data.company || data.name}`);
  const body = encodeURIComponent(`Name: ${data.name}\nWork email: ${data.email}\nCompany: ${data.company || 'Not provided'}\nWebsite: ${data.website || 'Not provided'}\nGoal: ${data.goal}\nEstimated requirement: ${data.requirement || 'Not provided'}\n\nAdditional details:\n${data.details || 'Not provided'}`);
  window.location.href = `mailto:jiwanjyotibanerjee@gmail.com?subject=${subject}&body=${body}`;
  status.textContent = 'Your email app should open with the message ready to send.';
  status.classList.add('success');
  if (typeof window.gtag === 'function') window.gtag('event', 'form_submit', { method: 'mailto' });
});

const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

const linkedinUrl = 'https://www.linkedin.com/in/jiwanjyoti-banerjee-57954213b/';
document.querySelectorAll('a[href="https://www.linkedin.com"]').forEach((link) => { link.href = linkedinUrl; });
