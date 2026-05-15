export default function MobileModule() {
    const burgerBtn = document.getElementById("hamburger");

    const mobile = document.querySelector(".mobile");
    const mobileOverLay = document.querySelector(".mobile-overlay");
    const body = document.getElementsByTagName("body")[0];
    const header = document.querySelector(".hd");
    const mobileClose = document.querySelector(".mobile-close");
    let isOpen = false;

    function HandleOpen() {
        isOpen = !isOpen;
        if (isOpen) {
            burgerBtn.classList.add("active");
            mobile.classList.add("open");
            mobileOverLay.classList.add("open");
            body.classList.add("no-scroll");
            header.classList.add("hd-custom");
        } else {
            burgerBtn.classList.remove("active");
            mobile.classList.remove("open");
            mobileOverLay.classList.remove("open");
            body.classList.remove("no-scroll");
            header.classList.remove("hd-custom");
        }
    }

    function HandleClose() {
        isOpen = false;
        burgerBtn.classList.remove("active");
        mobile.classList.remove("open");
        mobileOverLay.classList.remove("open");
        header.classList.remove("sticky");
        body.classList.remove("no-scroll");
    }

    if (burgerBtn) {
        burgerBtn.addEventListener("click", () => {
            HandleOpen();
        });
    }
    if (mobileClose) {
        mobileClose.addEventListener("click", function () {
            HandleClose();
        });
    }
    if (mobileOverLay) {
        mobileOverLay.addEventListener("click", function () {
            HandleClose();
        });
    }
    const menuNavs = document.querySelectorAll(".hd .menu-nav");
    if (menuNavs.length) {
        menuNavs.forEach((item) => {
            const menuLinks = item.querySelectorAll(
                ".menu-item.dropdown >.menu-link"
            );
            menuLinks.forEach((link) => {
                if (!link.querySelector(".fa-chevron-down")) {
                    const contentOld = link.innerHTML;
                    const contentNew = `${contentOld} <i class="fa-solid fa-chevron-down"></i>`;
                    link.innerHTML = contentNew;
                }
            });
        });
    }

    const arrowIcon = document.querySelectorAll(
        ".mobile-nav .menu-list .menu-item.dropdown a i"
    );
    if (arrowIcon) {
        arrowIcon.forEach((item) => {
            const menu =
                item.parentElement.parentElement.querySelectorAll(
                    ".menu-list"
                )[0];
            $(menu).slideUp();
            item.addEventListener("click", (e) => {
                e.preventDefault();
                $(menu).stop().slideToggle();
                $(item.parentElement.parentElement).toggleClass("active");
            });
        });
    }
}
