export default function infiniteModule() {
    function twinkleStar() {
        let container = document.querySelector('.infiniteJs');
        var star = document.createElement('span');
        star.className = 'star';
        star.classList.add('active');
        star.style.setProperty('--size', Math.random() * 2 + 3 + 'vmin');
        star.style.left = Math.floor(Math.random() * 100) + '%';
        star.style.top = Math.floor(Math.random() * 100) + '%';
        star.onanimationend = function () {
            this.remove();
        };
        container.appendChild(star);
    }
    setInterval(twinkleStar, 70);
}