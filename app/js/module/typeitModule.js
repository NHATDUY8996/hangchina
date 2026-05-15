export default function typeitModule() {
    const typeItJs = document.querySelectorAll(".typeitJs");
    if (!typeItJs) return;
    typeItJs.forEach((item) => {
        const texts = JSON.parse(item.getAttribute("data-type-text"));
        new TypeIt(item, {
            strings: texts,
            deleteSpeed: 40,
            breakLines: false,
            lifeLike: true,
            speed: 50,
            loop: true,
        }).go();
    });
}
