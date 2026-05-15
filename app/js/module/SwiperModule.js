export default function SwiperModule() {
    function functionSlider(element, customizeOption, typePagi) {
        const swiperSlider = document.querySelectorAll(element);
        if (swiperSlider) {
            swiperSlider.forEach((item) => {
                const swiper = item.querySelector(".swiper");
                const pagi = item.querySelector(".swiper-pagination");
                const next = item.querySelector(".next");
                const prev = item.querySelector(".prev");
                if (!typePagi) {
                    typePagi = "bullets";
                }
                var slide = new Swiper(swiper, {
                    watchSlidesProgress: true,
                    pagination: {
                        el: pagi,
                        type: typePagi,
                        clickable: true,
                    },
                    navigation: {
                        nextEl: next,
                        prevEl: prev,
                    },
                    fadeEffect: {
                        crossFade: true,
                    },
                    ...customizeOption,
                });
            });
        }
    }

    functionSlider(".swiperCoverFlow", {
        speed: 1200,
        slidesPerView: "auto",
        effect: "coverflow",
        parallax: true,
        grabCursor: true,
        centeredSlides: true,
        coverflowEffect: {
            rotate: 0.05,
            depth: 0,
            stretch: 0,
            modifier: 1,
            slideShadows: false,
        },
        on: {
            init: function () {
                let swiper = this;
                for (let i = 0; i < swiper.slides.length; i++) {
                    $(swiper.slides[i])
                        .find(".bg-coverflow")
                        .attr({
                            "data-swiper-parallax": 0.9 * swiper.width,
                            "data-swiper-paralalx-opacity": 0.1,
                        });
                }
            },
            resize: function () {
                this.update();
            },
        },
    });

    const rvwSwiper = new Swiper(".rvw-swiper .swiper", {
        speed: 1000,
        effect: "slide",
        slidesPerView: "auto",
        spaceBetween: 16,
        breakpoints: {
            0: {
                slidesPerView: 1.3,
            },
            500: {
                slidesPerView: 2,
            },
            991: {
                slidesPerView: 1,
                autoHeight: true,
                spaceBetween: 20,
                direction: "vertical",
            },
        },
        navigation: {
            nextEl: ".rvw-swiper .next",
            prevEl: ".rvw-swiper .prev",
        },
        pagination: {
            el: ".rvw-swiper .swiper-pagination",
        },
    });
    const cusrvwSwiper = new Swiper(".cus-rvw-swiper .swiper", {
        speed: 1000,
        grabCursor: true,
        slidesPerView: "auto",
        spaceBetween: 16,
        effect: "coverflow",
        breakpoints: {
            0: {
                effect: "slide",
                slidesPerView: 1.3,
            },
            500: {
                effect: "slide",
                slidesPerView: 2,
            },
            991: {
                direction: "vertical",
                effect: "coverflow",
                centeredSlides: true,
                coverflowEffect: {
                    rotate: 0,
                    depth: 150,
                    stretch: 430,
                    modifier: 1,
                    slideShadows: false,
                },
            },
        },
    });
    rvwSwiper.controller.control = cusrvwSwiper;
    cusrvwSwiper.controller.control = rvwSwiper;

    functionSlider(".our-ser-swiper", {
        speed: 1000,
        effect: "slide",
        slidesPerView: "auto",
    });

    functionSlider(".swiper-rows-4", {
        speed: 1000,
        slidesPerView: "auto",
        effect: "slide",
        breakpoints: {
            0: {
                slidesPerView: 1.5,
            },
            500: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 3,
            },
            991: {
                slidesPerView: 4,
            },
        },
    });

    functionSlider(".swiper-rows-3", {
        speed: 1000,
        slidesPerView: "auto",
        effect: "slide",
        breakpoints: {
            0: {
                slidesPerView: 1.5,
            },
            500: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 3,
            },
        },
    });

    const swiperThumbBlock = document.querySelectorAll(".swiperThumbBlock");
    if (swiperThumbBlock) {
        swiperThumbBlock.forEach((item, i) => {
            const swiperMain = item.querySelector(".swiperMainSw .swiper");
            const swiperThumb = item.querySelector(".swiperThumbSw .swiper");

            const itemImg = new Swiper(swiperThumb, {
                speed: 1000,
                slidesPerView: "auto",
                grabCursor: true,
                loop: false,
                initialSlide: 0,
            });

            const itemMain = new Swiper(swiperMain, {
                speed: 1000,
                slidesPerView: "auto",
                effect: "fade",
                navigation: {
                    nextEl: item.querySelector(".btn-navi.next"),
                    prevEl: item.querySelector(".btn-navi.prev"),
                },
                // initialSlide: 0,
                fadeEffect: {
                    crossFade: true,
                },
                thumbs: {
                    swiper: itemImg,
                },
            });

            itemMain.on("slideChange", () => {
                const activeIndex = itemMain.realIndex;
                itemImg.slideTo(activeIndex);
            });
        });
    }

    if (innerWidth < 1200) {
        functionSlider(".serhot-slider", {
            speed: 1000,
            slidesPerView: "auto",
            spaceBetween: 16,
            effect: "slide",
            breakpoints: {
                0: {
                    slidesPerView: 1.5,
                },
                500: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 3,
                },
            },
        });
    }
}
