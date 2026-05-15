export default function componentsModule() {
    // table custom
    $(document).ready(function () {
        $(".mona-content table").each(function () {
            if (!$(this).parent().hasClass("table-scroll-x")) {
                $(this).wrap("<div class='table-scroll-x'></div>");
            }
        });
    });

    // scroll target area
    const scrollTarget = document.querySelectorAll(".scroll-target");
    const targetActive = document.querySelector(".target-active");

    if (scrollTarget.length > 0) {
        function handleScroll() {
            scrollTarget.forEach((scrollitem) => {
                const itemTop = scrollitem.offsetTop;
                const itemBottom = itemTop + scrollitem.offsetHeight;
                const scrollY = window.scrollY + window.innerHeight / 2;

                if (scrollY > itemTop + 400 && scrollY < itemBottom - 100) {
                    targetActive?.classList.add("active");
                } else {
                    targetActive?.classList.remove("active");
                }
            });
        }

        handleScroll();
        window.addEventListener("scroll", handleScroll);
    }
}
