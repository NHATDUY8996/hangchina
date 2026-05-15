export default function animateModule() {
    let $window = $(window);

    function scrollAddClass(el, className) {
        $(el).each(function () {
            let el = this;
            if ($(el).offset().top < $window.scrollTop() + ($window.height() / 10) * 8) {
                $(el).addClass(className);
            }
        });
    }

    function reScrollAddClass(el, className) {
        $(el).each(function () {
            let element = this;
            const $el = $(element);

            // 1. Tính toán vị trí của phần tử
            const elementTop = $el.offset().top;
            const elementBottom = elementTop + $el.outerHeight(); // Thêm chiều cao của phần tử

            // 2. Tính toán vị trí của Viewport
            const viewportTop = $window.scrollTop();
            const viewportBottom = viewportTop + $window.height();

            // 3. Đặt một offset để kích hoạt (ví dụ: 150px từ đáy)
            const offset = 150;

            if (
                // Phần tử bắt đầu đi vào từ dưới (Top của phần tử < Vị trí Bottom của Viewport - offset)
                elementTop < viewportBottom - offset &&
                // Phần tử chưa cuộn qua khỏi Viewport (Bottom của phần tử > Vị trí Top của Viewport + offset)
                elementBottom > viewportTop + offset
            ) {
                $el.addClass(className);
            } else {
                $el.removeClass(className);
            }
        });
    }

    function bindImageAnimations() {
        // scrollAddClass(".load-img", "is-inview");
        // scrollAddClass(".load-img-second", "is-isview");
        // scrollAddClass(".load-img-third", "is-inview");
        // scrollAddClass(".txt-focus", "is-inview");
        // scrollAddClass(".txt-animated", "is-inview");
        // scrollAddClass(".txt-spl", "is-inview");
        scrollAddClass(".add-class", "is-inview");
        reScrollAddClass(".re-add-class", "re-is-inview");

        $window.on("scroll", function () {
            // scrollAddClass(".load-img", "is-inview");
            // scrollAddClass(".load-img-second", "is-inview");
            // scrollAddClass(".load-img-third", "is-inview");
            // scrollAddClass(".txt-focus", "is-inview");
            // scrollAddClass(".txt-animated", "is-inview");
            // scrollAddClass(".txt-spl", "is-inview");
            scrollAddClass(".add-class", "is-inview");
            reScrollAddClass(".re-add-class", "re-is-inview");
        });
    }

    bindImageAnimations();

    // ---move item ---
    // let moveItems = document.querySelectorAll(".move-item");
    // let height = window.innerHeight;
    // if (moveItems.length > 0 && window.innerWidth > 1200) {
    //     window.addEventListener("scroll", () => {
    //         moveItems.forEach((item) => {
    //             let pos = item.getBoundingClientRect().top;
    //             if (pos > -height / 2 && pos < height) {
    //                 let Y = (pos / height) * 100;
    //                 if (item.classList.contains("mx")) {
    //                     item.style.transform = `translateX(` + Y + `px)`;
    //                 } else {
    //                     item.style.transform = `translateY(` + Y + `px)`;
    //                 }
    //             }
    //         });
    //     });
    // }
}
