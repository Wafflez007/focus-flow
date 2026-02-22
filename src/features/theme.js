import { getTheme, saveTheme } from '../utils/storage.js';

export function initTheme() {
  const htmlElement = document.documentElement;
  const themeToggles = [document.getElementById('themeToggle'), document.getElementById('mobileThemeToggle')];

  const savedTheme = getTheme();
  if (savedTheme === 'light') htmlElement.classList.remove('dark');
  else htmlElement.classList.add('dark');

  themeToggles.forEach(btn => {
     if(!btn) return;
     btn.addEventListener('click', () => {
       htmlElement.classList.toggle('dark');
       saveTheme(htmlElement.classList.contains('dark') ? 'dark' : 'light');
     });
  });
}