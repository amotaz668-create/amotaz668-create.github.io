const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const languageToggle = document.getElementById('languageToggle');

function setTheme(theme) {
  const light = theme === 'light';
  document.body.classList.toggle('light', light);
  themeToggle.textContent = light ? '☾' : '☼';
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  localStorage.setItem('portfolio-theme', light ? 'light' : 'dark');
}

function setLanguage(language) {
  const arabic = language === 'ar';
  root.lang = arabic ? 'ar' : 'en';
  root.dir = arabic ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-en]').forEach((element) => {
    element.textContent = arabic ? element.dataset.ar : element.dataset.en;
  });
  languageToggle.textContent = arabic ? 'EN' : 'AR';
  languageToggle.setAttribute('aria-label', arabic ? 'Switch to English' : 'Switch to Arabic');
  localStorage.setItem('portfolio-language', language);
}

themeToggle.addEventListener('click', () => setTheme(document.body.classList.contains('light') ? 'dark' : 'light'));
languageToggle.addEventListener('click', () => setLanguage(root.lang === 'ar' ? 'en' : 'ar'));

setTheme(localStorage.getItem('portfolio-theme') || 'dark');
setLanguage(localStorage.getItem('portfolio-language') || 'en');