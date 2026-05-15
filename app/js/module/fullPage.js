import CountUpModule from "./CountUpModule.js";
import textAniModule from "./textAniModule.js";
import animateModule from "./AnimatedModule.js";

export default function fullPage() {
    if (window.innerWidth > 1200) {
        let activatedSections = new Set();
        new fullpage("#fullpage", {
            navigation: true,
            scrollingSpeed: 800,
            autoScrolling: true,
            navigationPosition: "left",
            fitToSection: false,
            scrollOverflow: false,
            autoHeight: true,
            // scrollHorizontally: true,
            // normalScrollElements: ".ft",
            afterLoad: function (origin, destination) {
                const header = document.querySelector(".hd");
                const headerNav = header.querySelector(".hd-bot");
                const burger = header.querySelector(".hd-burger");
                const cta = document.querySelector(".bar-fixed");
                const footer = document.querySelector("footer");
                const admin = document.querySelector(".admin-bar");

                // cta.classList.add("active");

                if (admin) {
                    if (destination.index >= 1) {
                        header.style.top = "0";
                    } else {
                        header.style.top = "32px";
                    }
                }
                // nếu scroll lớn hơn 1 section

                if (destination.index >= 1) {
                    header.classList.add("sticky");
                    headerNav.style.display = "none";
                    header.classList.add("hd-small");
                    burger.style.display = "flex";
                } else {
                    header.classList.remove("sticky");
                    header.classList.remove("hd-small");
                    headerNav.removeAttribute("style");
                    burger.removeAttribute("style");
                }

                let activeSection = destination.item; // Lấy section đang active
                // Nếu section có class 'trigger-js', thì chạy JavaScript
                if (
                    activeSection.classList.contains("active") &&
                    !activatedSections.has(activeSection)
                ) {
                    activeSection.classList.add("is-inview");
                    activatedSections.add(activeSection);
                    CountUpModule(); // Gọi function khi section có class 'trigger-js' active
                    textAniModule();
                    animateModule();
                }
            },
        });
    }

    if (window.innerWidth > 1200) {
        document.querySelectorAll(".scrollable-content").forEach((el) => {
            el.addEventListener("wheel", function (event) {
                event.stopPropagation();
            });
        });

        $(".re-select-main").on("select2:open", () => {
            const dropdown = document.querySelector(
                ".select2-container--open .select2-results__options"
            );
            if (dropdown) {
                dropdown.addEventListener(
                    "wheel",
                    function (e) {
                        e.stopPropagation(); // Ngăn sự kiện lăn chuột lan tới FullPage
                    }, {
                        passive: false,
                    }
                );
            }
        });

        $(".re-select-main").on("select2:close", () => {
            $("body").removeClass("select2-open");
        });
    }
}