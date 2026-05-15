export default function ukyoModule() {
    const parallaxs = document.querySelectorAll(".ukyoJs img");

    parallaxs.forEach((parallax) => {
        new Ukiyo(parallax, {
            scale: 1.2, // 1~2 is recommended
            speed: 2, // 1~2 is recommendedp
            willChange: true,
            wrapperClass: "ukiyo-wrapper",
            externalRAF: false,
        });
    });
}
