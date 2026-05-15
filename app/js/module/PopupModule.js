export default function PopupModule() {
    const popupClose = document.querySelectorAll(".popup-close");
    const popupOverlay = document.querySelectorAll(".popup-overlay");
    const body = document.getElementsByTagName("body")[0];
    const popup = document.querySelectorAll(".popup");
    const popupSeeMores = document.querySelectorAll(".popup-see-more");


    if (popupClose) {
        popupClose.forEach((item) => {
            item.addEventListener("click", () => {
                popup.forEach((item) => {
                    item.classList.remove("open");
                    body.classList.remove("no-scroll");
                });
            });
        });
    }
    if (popupOverlay) {
        popupOverlay.forEach((item) => {
            item.addEventListener("click", () => {
                popup.forEach((item) => {
                    item.classList.remove("open");
                    body.classList.remove("no-scroll");
                });
            });
        });
    }

    const popupOpens = document.querySelectorAll(".popup-open");
    if (popupOpens) {
        popupOpens.forEach((item) => {
            item.addEventListener("click", (e) => {
                e.preventDefault();
                const idString = item.getAttribute("data-popup");
                if (popup) {
                    popup.forEach((item) => {
                        if (item.getAttribute("data-popup-id") == idString) {
                            item.classList.add("open");
                            body.classList.add("no-scroll");
                        }
                    });
                }
            });
        });
    }

    if (popupSeeMores) {
        popupSeeMores.forEach((popupSeeMore) => {
            const popupWrapper = popupSeeMore.querySelector(".popup-wrapper");
            const itemJs = document.querySelectorAll(".item-js");
            console.log(itemJs);

            if (itemJs) {
                itemJs.forEach((item) => {
                    const btnLoad = item.querySelector(".load-more");
                    const content = item.querySelector(".content-js .desc");

                    if (!btnLoad || !content) return;

                    const txtShow = btnLoad.getAttribute("data-show");
                    const txtHide = btnLoad.getAttribute("data-hide");
                    const item_html = item.outerHTML;

                    const lineHeight = parseFloat(getComputedStyle(content).lineHeight);
                    const height = content.scrollHeight;
                    const numberOfLines = Math.round(height / lineHeight);
                    const lineLimit = 4;

                    if (numberOfLines > lineLimit) {
                        content.classList.add("hide");
                        btnLoad.style.display = "inline-block";
                        updateBtnText();

                    } else {
                        btnLoad.style.display = "none";

                    }

                    function updateBtnText() {
                        const isExpanded = content.classList.contains("show");
                        btnLoad.innerHTML = isExpanded ? txtHide : txtShow;
                    }

                    btnLoad.addEventListener("click", function () {
                        popupWrapper.innerHTML = item_html;
                        popupSeeMore.classList.add("active");
                    });
                });
            }
        })
    }

    // function setCookie(name, value, minutes) {
    //     const date = new Date();
    //     date.setTime(date.getTime() + minutes * 60 * 1000); // minutes to milliseconds
    //     document.cookie = `${name}=${value};expires=${date.toUTCString()};path=/;SameSite=Lax`;
    // }

    // function getCookie(name) {
    //     const cookies = document.cookie.split(";");
    //     for (let i = 0; i < cookies.length; i++) {
    //         const cookie = cookies[i].trim();
    //         if (cookie.startsWith(name + "=")) {
    //             return cookie.substring(name.length + 1);
    //         }
    //     }
    //     return null;
    // }

    // function checkAndShowPopup() {
    //     const popupEle = document.querySelector(".popup-event");
    //     if (popupEle) {
    //         const isPopupShown = getCookie("PopupShown");
    //         if (!isPopupShown) {
    //             setCookie("PopupShown", "true", 15);
    //             popupEle.closest(".popup").style.display = "block";
    //             popupEle.closest(".popup").classList.add("open");
    //         } else {
    //             popupEle.closest(".popup").remove();
    //             popupEle.closest(".popup").style.display = "none";
    //             popupEle.closest(".popup").classList.remove = "open";
    //         }
    //     }
    // }

    // checkAndShowPopup();
}