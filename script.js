// 1. Находим элементы на странице по их ID и тегам
const themeBtn = document.getElementById('theme-btn');
const body = document.body;

// 2. Вешаем "слушатель клика" на кнопку
themeBtn.addEventListener('click', () => {
  // 3. Переключаем класс 'light-theme' у body
  body.classList.toggle('light-theme');
});