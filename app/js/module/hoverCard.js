export default function hoveCard() {
    const cards = document.querySelectorAll('.hover3d');

    cards.forEach((card) => {
        let bounds = card.getBoundingClientRect();
        let mouseX = 0,
            mouseY = 0;
        let isMouseOver = false;

        function update() {
            if (!isMouseOver) return;

            const leftX = mouseX - bounds.x;
            const topY = mouseY - bounds.y;
            const center = {
                x: leftX - bounds.width / 2,
                y: topY - bounds.height / 2
            };
            const distance = Math.sqrt(center.x ** 2 + center.y ** 2);

            card.style.transform = `
            perspective(1000px)
            scale3d(1.07, 1.07, 1.07)
            rotate3d(
                ${center.y / 100},
                ${-center.x / 100},
                0,
                ${Math.log(distance) * 2}deg
            )
        `;

            const glow = card.querySelector('.glow');
            if (glow) {
                glow.style.backgroundImage = `
                radial-gradient(
                    circle at
                    ${center.x * 2 + bounds.width/2}px
                    ${center.y * 2 + bounds.height/2}px,
                    #ffffff55,
                    #0000000f
                )
            `;
            }

            requestAnimationFrame(update); // gọi tiếp frame sau
        }

        card.addEventListener('mouseenter', () => {
            bounds = card.getBoundingClientRect();
            isMouseOver = true;
            requestAnimationFrame(update);
        });

        card.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        card.addEventListener('mouseleave', () => {
            isMouseOver = false;
            card.style.transform = "perspective(1000px) scale3d(1,1,1) rotate3d(0,0,0,0deg)";
            const glow = card.querySelector('.glow');
            if (glow) glow.style.backgroundImage = '';
        });
    });


}