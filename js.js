
document.getElementById('butt1').onclick = function() {
    const salem = document.getElementById('salem');
    salem.classList.add('salem-bg');

    // Очищаем предыдущие таймеры, если они были
    if (salem.dataset.bgInterval) {
        clearInterval(salem.dataset.bgInterval);
    }
    if (salem.dataset.timeInterval) {
        clearInterval(salem.dataset.timeInterval);
    }

    // Функция для генерации случайного цвета
    function getRandomColor() {
        return `rgb(${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)})`;
    }

    // Таймер для смены цвета фона
    const bgIntervalId = setInterval(() => {
        salem.style.backgroundColor = getRandomColor();
    }, 500);
    salem.dataset.bgInterval = bgIntervalId;

    // Функция для обновления времени
    function updateGreeting() {
        const now = new Date();
        const h = String(now.getHours()).padStart(2, '0');
        const m = String(now.getMinutes()).padStart(2, '0');
        const s = String(now.getSeconds()).padStart(2, '0');
        salem.textContent = `Привет Бабушка Галя, передаю тебе этот привет в ${h}:${m}:${s}`;
    }

    updateGreeting(); // показать сразу
    const timeIntervalId = setInterval(updateGreeting, 1000);
    salem.dataset.timeInterval = timeIntervalId;
};