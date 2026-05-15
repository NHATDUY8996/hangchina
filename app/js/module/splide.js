export default function splideModule() {
    function splideJs(ele, customizeOption) {
        const slideBlocks = document.querySelectorAll(ele);
        if (slideBlocks.length > 0) {
            slideBlocks.forEach((splide) => {
                const splideEle = splide.querySelector(".splide");
                new Splide(splideEle, {
                    ...customizeOption,
                });
            });
        }
    }

    function splideJsAuto(ele, customizeOption) {
        const slideBlocks = document.querySelectorAll(ele);
        if (slideBlocks.length > 0) {
            slideBlocks.forEach((splide) => {
                const splideEle = splide.querySelector(".splide");
                new Splide(splideEle, {
                    ...customizeOption,
                }).mount(window.splide.Extensions);
            });
        }
    }

    splideJsAuto(".autoSplide", {
        type: "loop",
        autoScroll: {
            speed: 0.5,
        },
        arrows: false,
        pagination: false,
        gap: 80,
        perPage: 6,
        easing: "linear",
        breakpoints: {
            1024: {
                gap: 40,
            },
            768: {
                perPage: 4,
            },
            575: {
                gap: 20,
            },
        },
    });
}
