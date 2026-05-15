export default function HamModule() {
    const burgerBtn = document.getElementById("hamburger");
    const mobile = document.querySelector(".mobile");
    const mobileOverLay = document.querySelector(".mobile-overlay");
    const body = document.getElementsByTagName("body")[0];
    let header_ele = document.querySelector(".hd");
    const mobileClose = document.querySelector(".mobile-close");
    let isOpen = false;

    function HandleOpen() {
        isOpen = !isOpen;
        if (isOpen) {
            burgerBtn.classList.add("active");
            mobile.classList.add("open");
            mobileOverLay.classList.add("open");
            body.classList.add("no-scroll");
        } else {
            burgerBtn.classList.remove("active");
            mobile.classList.remove("open");
            mobileOverLay.classList.remove("open");
            body.classList.remove("no-scroll");
        }
    }

    function HandleClose() {
        isOpen = false;
        burgerBtn.classList.remove("active");
        mobile.classList.remove("open");
        mobileOverLay.classList.remove("open");
        header_ele.classList.remove("sticky");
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
}