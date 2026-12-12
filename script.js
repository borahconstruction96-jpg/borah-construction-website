document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const langToggle = document.getElementById('langToggle');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    }));
  }

  let currentLang = 'en';
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'as' : 'en';
      document.documentElement.lang = currentLang;
      document.querySelectorAll('[data-en][data-as]').forEach(el => {
        el.innerHTML = el.dataset[currentLang];
      });
      langToggle.textContent = currentLang === 'en' ? 'অসমীয়া' : 'English';
      langToggle.setAttribute('aria-label', currentLang === 'en' ? 'Switch to Assamese' : 'Switch to English');
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
