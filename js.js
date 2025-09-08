document.getElementById('butt1').onclick = function() {
    const salem = document.getElementById('salem');
    salem.textContent = 'Привет Бабушка Галя , передаю тебе этот привет в 13:44';
    salem.classList.add('salem-bg');
    if (salem.dataset.bgInterval) return;
     function getRandomColor() {
        return `rgb(${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)})`;
    }
     const intervalId = setInterval(() => {
        salem.style.backgroundColor = getRandomColor();
    }, 500);
    salem.dataset.bgInterval = intervalId;
};