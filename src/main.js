import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  const switchToggle = document.querySelector('#switch-toggle');
  const switchButton = document.getElementById('switch-button');
  const burgerButton = document.querySelector('.trigger-button');
  const navbar = document.querySelector('.navbar');

  // Відновлюємо тему з localStorage
  let isDarkmode = localStorage.getItem('isDarkmode') === 'true';

  const darkIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none"
      viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M21 12.79A9 9 0 1111.21 3
           7 7 0 0021 12.79z" />
    </svg>`;

  const lightIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none"
      viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M12 3v1m0 16v1m9-9h-1M4 12h3
           m15.364 6.364L20.707 17.707M6.343 6.343l-.707-.707
           M6.343 17.657l-.707.707M16 12a4 4 0 01-8 0 4 4 0 018 0z" />
    </svg>`;

  // Функция для переключения темы
  function switchTheme() {
    if (isDarkmode) {
      document.documentElement.classList.add('dark');
      switchToggle.classList.remove('bg-yellow-500', '-translate-x-2');
      switchToggle.classList.add('bg-gray-700', 'translate-x-full');
      switchToggle.innerHTML = darkIcon;
    } else {
      document.documentElement.classList.remove('dark');
      switchToggle.classList.remove('bg-gray-700', 'translate-x-full');
      switchToggle.classList.add('bg-yellow-500', '-translate-x-2');
      switchToggle.innerHTML = lightIcon;
    }
  }

  // Обработчик переключения темы
  function toggleTheme() {
    isDarkmode = !isDarkmode;
    localStorage.setItem('isDarkmode', isDarkmode);
    switchTheme();
  }

  // Навешиваем слушатели
  if (switchButton && switchToggle) {
    switchButton.addEventListener('click', toggleTheme);
  }

  if (burgerButton && navbar) {
    burgerButton.addEventListener('click', () => {
      navbar.classList.toggle('vertical');
      navbar.classList.add('block'); // чтобы точно показывалось
    });
  }

  // Применяем сохранённую тему при загрузке
  switchTheme();
});
