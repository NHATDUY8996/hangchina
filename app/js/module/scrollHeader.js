export default function scrollHeader() {
    const headerDiv = document.querySelector(".hd");
    const contactFixed = document.querySelector(".bar-fixed");

    if (headerDiv) {
        let prevScrollpos = window.scrollY;

        // function stickyHeader() {
        //     if (window.scrollY > 5) {
        //         headerDiv.classList.add("sticky");
        //     } else {
        //         headerDiv.classList.remove("sticky");
        //         headerDiv.removeAttribute("style");
        //     }
        // }

        function hideHeader() {
            let currentScrollPos = window.scrollY;
            if (window.scrollY > headerDiv.clientHeight) {
                headerDiv.classList.add("hd-custom");
                if (
                    prevScrollpos > currentScrollPos ||
                    currentScrollPos < headerDiv.headerBottom
                ) {
                    headerDiv.classList.remove("hide-hd");
                } else {
                    headerDiv.classList.add("hide-hd");
                }
                prevScrollpos = currentScrollPos;
            } else {
                headerDiv.removeAttribute("style");
                headerDiv.classList.remove("hd-custom");
            }
        }

        hideHeader();
        // stickyHeader();
        window.addEventListener("scroll", hideHeader);
    }

    if (contactFixed) {
        function handleScrollHeader() {
            var prevScrollpos = window.scrollY;
            var barBottom = menuListLink.offsetTop + menuListLink.offsetHeight;
            var currentScrollPos = window.scrollY;

            if (
                prevScrollpos > currentScrollPos ||
                currentScrollPos < barBottom
            ) {
                menuListLink.classList.add("active");
            } else {
                menuListLink.classList.remove("active");
            }

            prevScrollpos = currentScrollPos;
        }

        function handleOnHeader() {
            if (window.scrollY <= headerDiv.clientHeight) {
                contactFixed.classList.remove("active");
            }
        }

        window.addEventListener("scroll", handleOnHeader);
    }
}
