export default function TabModule() {
    let tab = document.querySelectorAll(".tabJS");
    if (tab) {
        tab.forEach((t) => {
            let tBtn = t.querySelectorAll(".tabBtn");
            let tPanel = t.querySelectorAll(".tabPanel");

            // for tab
            if (tBtn.length !== 0 && tPanel.length === tBtn.length) {
                tBtn[0].classList.add("active");
                tPanel[0].classList.add("open");
                $(tPanel[0]).stop().slideDown();

                for (let i = 0; i < tBtn.length; i++) {
                    tBtn[i].addEventListener("click", showPanel);

                    function showPanel(e) {
                        e.preventDefault();
                        for (let a = 0; a < tBtn.length; a++) {
                            tBtn[a].classList.remove("active");
                            tPanel[a].classList.remove("open");
                            $(tPanel[a]).stop().slideUp(400);
                        }
                        tBtn[i].classList.add("active");
                        tPanel[i].classList.add("open");
                        $(tPanel[i]).stop().slideDown(400);
                    }
                }
            }
        });
    }

    // const opLists = document.querySelectorAll(".tabSlideJs");
    // if (opLists) {
    //     opLists.forEach((opListItem) => {
    //         const opItems = opListItem.querySelectorAll(".tab-slide-item");

    //         function checkScrollPosition() {
    //             const scrollLeft = opListItem.scrollLeft;
    //             const maxScrollLeft = opListItem.scrollWidth - opListItem.clientWidth;
    //             const tabParent = opListItem.parentElement;
    //             const tolerance = 5; // cho phép lệch vài px

    //             if (scrollLeft <= tolerance) {
    //                 tabParent.classList.add("fade-right");
    //                 tabParent.classList.remove("fade-left");
    //             } else if (scrollLeft >= maxScrollLeft - tolerance) {
    //                 tabParent.classList.add("fade-left");
    //                 tabParent.classList.remove("fade-right");
    //             } else {
    //                 tabParent.classList.add("fade-left", "fade-right");
    //             }
    //         }

    //         function checkEmpty() {
    //             opListItem.scrollWidth > opListItem.parentElement.scrollWidth ? checkScrollPosition() : null;
    //             opListItem.scrollWidth > opListItem.parentElement.scrollWidth ? opListItem.style.paddingBottom = "10px" : opListItem.removeAttribute("style");
    //         }

    //         opItems.forEach((item) => {
    //             item.addEventListener("click", () => {
    //                 opItems.forEach((i) => i.classList.remove("active"));
    //                 item.classList.add("active");
    //                 const offset = 10;
    //                 const itemPosition = item.offsetLeft;
    //                 const itemWidth = item.offsetWidth;
    //                 const listWidth = opListItem.offsetWidth;
    //                 const scrollPosition = itemPosition - listWidth / 2 + itemWidth / 2;

    //                 opListItem.scroll({
    //                     left: scrollPosition,
    //                     behavior: 'smooth'
    //                 });

    //                 setTimeout(checkEmpty, 300);
    //             });
    //         });

    //         checkEmpty();
    //         opListItem.addEventListener("scroll", checkEmpty);
    //     });
    // }

    const opLists = document.querySelectorAll(".tabSlideJs");
    if (opLists) {
        opLists.forEach((opListItem) => {
            const opItems = opListItem.querySelectorAll(".tab-slide-item");
            const parentBlock = opListItem.closest(".process-main");
            const caret = parentBlock ? parentBlock.querySelector(".caret-js") : null;

            /**
             * Hàm tính toán và di chuyển caret
             * Đảm bảo caret luôn nằm trong khung nhìn (viewport) của container
             */
            function moveCaret(activeItem) {
                if (!caret || !activeItem) return;

                const itemWidth = activeItem.offsetWidth;
                const itemLeft = activeItem.offsetLeft; // Vị trí tuyệt đối trong dải tab
                const caretWidth = caret.offsetWidth;
                const scrollLeft = opListItem.scrollLeft; // Khoảng cách đã cuộn
                const containerWidth = opListItem.offsetWidth; // Chiều rộng vùng hiển thị thực tế

                // 1. Tính vị trí của tab HIỆN TẠI trên màn hình
                // (Vị trí thực - đã cuộn đi)
                let targetLeft = itemLeft - scrollLeft + itemWidth / 2 - caretWidth / 2;

                // 2. LOGIC CHẶN BIÊN:
                // Giới hạn caret chỉ được chạy từ 0 đến (chiều rộng container - chiều rộng caret)
                const minAllowed = 0;
                const maxAllowed = containerWidth - caretWidth;

                if (targetLeft < minAllowed) targetLeft = minAllowed;
                if (targetLeft > maxAllowed) targetLeft = maxAllowed;

                // 3. Gán vị trí bằng 'left'
                caret.style.left = `${targetLeft}px`;
            }

            opItems.forEach((item) => {
                item.addEventListener("click", () => {
                    opItems.forEach((i) => i.classList.remove("active"));
                    item.classList.add("active");

                    // Tính toán scroll để tab vào giữa khung nhìn
                    const itemPosition = item.offsetLeft;
                    const itemWidth = item.offsetWidth;
                    const listWidth = opListItem.offsetWidth;
                    const scrollPosition = itemPosition - listWidth / 2 + itemWidth / 2;

                    opListItem.scroll({
                        left: scrollPosition,
                        behavior: "smooth",
                    });

                    // Cập nhật caret liên tục trong khi scroll mượt đang chạy
                    // Cách này giúp caret không bị "văng" ra ngoài lúc dải tab đang trượt
                    let scrollTimer = setInterval(() => moveCaret(item), 10);
                    setTimeout(() => {
                        clearInterval(scrollTimer);
                        moveCaret(item); // Chốt vị trí cuối cùng
                    }, 600);
                });
            });

            // Lắng nghe sự kiện scroll (dành cho scroll tay hoặc cập nhật liên tục)
            opListItem.addEventListener("scroll", () => {
                const currentActive = opListItem.querySelector(".tab-item.active");
                if (currentActive) moveCaret(currentActive);

                // Gọi hàm check shadow của bạn nếu cần
                if (typeof checkEmpty === "function") checkEmpty();
            });

            // Khởi tạo vị trí khi trang load xong
            window.addEventListener("load", () => {
                const initialActive = opListItem.querySelector(".tab-item.active");
                if (initialActive) moveCaret(initialActive);
            });
        });
    }
}
