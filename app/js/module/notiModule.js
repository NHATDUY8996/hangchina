export default function notiModule() {
    function toastNoti(notiElement, apiUrl, totalItem, boxGap, setIntervalFn, setTimeoutShow, setTimeoutRemove) {
        const notiEle = document.querySelector(notiElement);

        if (!notiEle) return;

        // convert về number
        totalItem = Number(totalItem);
        boxGap = Number(boxGap);
        setIntervalFn = Number(setIntervalFn);
        setTimeoutShow = Number(setTimeoutShow);
        setTimeoutRemove = Number(setTimeoutRemove);

        setTimeout(() => {
            notiEle.classList.add("show");
        }, 5000);

        fetch(apiUrl)
            .then((res) => res.json())
            .then((data) => {
                const bookingData = data.mona_theme_booking_success;
                const notiList = notiEle.querySelector(".noti-list");
                let currentIndex = 0;
                let intervalId;

                function updateTranslateY() {
                    const items = Array.from(notiList.children);
                    let offsetY = 0;

                    const gap = window.innerWidth > 1200 ? boxGap : boxGap / 2;

                    items.forEach((item) => {
                        item.style.transform = `translateY(-${offsetY}px)`;
                        offsetY += item.offsetHeight + gap;
                    });
                }

                function showNotification() {
                    if (document.hidden) return;

                    if (!bookingData || bookingData.length === 0) {
                        notiEle.remove();
                        return;
                    }

                    // ✅ FIX: remove trước khi add (giữ max 3 item)
                    if (notiList.children.length >= totalItem) {
                        const lastItem = notiList.lastElementChild;

                        lastItem.style.opacity = "0";

                        setTimeout(() => {
                            lastItem.remove();
                            updateTranslateY();
                        }, 400);
                    }

                    const item = bookingData[currentIndex];

                    const notiItem = document.createElement("div");
                    notiItem.className = "noti-item";
                    notiItem.innerHTML = `
                        <div class="in">
                            <span class="t-date">${item.date}</span>
                            <a href="${item.link}" class="tt">${item.title}</a>
                        </div>
                    `;

                    notiList.insertBefore(notiItem, notiList.firstChild);

                    // trạng thái ban đầu
                    notiItem.style.opacity = "0";
                    notiItem.style.transform = "translateY(0)";
                    notiItem.style.transition = "all 0.4s ease";

                    // show animation
                    setTimeout(() => {
                        notiItem.style.opacity = "1";
                    }, setTimeoutShow);

                    // update position
                    requestAnimationFrame(updateTranslateY);

                    currentIndex++;
                    if (currentIndex >= bookingData.length) {
                        currentIndex = 0;
                    }
                }

                intervalId = setInterval(showNotification, setIntervalFn);
                showNotification();
            })
            .catch((error) => console.error("Error fetching API:", error));
    }

    toastNoti(".noti-fixed", "./assets/api/noti.json", 3, 8, 5000, 500, 1000);
}
