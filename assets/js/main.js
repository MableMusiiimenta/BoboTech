document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('site-nav');
  const themeToggle = document.getElementById('themeToggle');
  const newsletterForm = document.getElementById('newsletterForm');
  const yearSpan = document.getElementById('year');

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Theme persistence
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('theme');
  const isDark = savedTheme ? savedTheme === 'dark' : prefersDark;
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme;
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('theme', next);
      themeToggle.textContent = next === 'dark' ? '☾' : '☀';
    });
  }

  // Newsletter form (demo only)
  if (newsletterForm) {
    const emailInput = document.getElementById('newsletterEmail');
    const help = newsletterForm.querySelector('.form-help');
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!emailInput || !emailInput.value || !emailInput.checkValidity()) {
        help.textContent = 'Please enter a valid email address.';
        return;
      }
      help.textContent = 'Thanks! We\'ll be in touch soon.';
      newsletterForm.reset();
    });
  }
});


