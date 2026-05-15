export default function toggleModule() {
    // toggle target
    const toggleTarget = document.querySelectorAll(".tgTarget");
    if (toggleTarget) {
        toggleTarget.forEach((targetItem) => {
            const dataTarget = targetItem.getAttribute("data-toggle-id");
            const btnToggle = document.querySelectorAll(".tgBtn");
            const btnRemove = document.querySelectorAll(".tgRmv");
            const hd_search = document.querySelector(".hd-search-box");
            btnToggle.forEach((btnItem) => {
                const dataBtn = btnItem.getAttribute("data-toggle");
                const dataNoScroll = btnItem.getAttribute("data-no-scroll");

                btnItem?.addEventListener("click", (e) => {
                    e.preventDefault();
                    if (dataTarget == dataBtn) {
                        targetItem.classList.toggle("active");
                    }
                    if (dataNoScroll) {
                        document.body.classList.toggle("no-scroll");
                    }
                    if (hd_search.classList.contains("active")) {
                        setTimeout(() => {
                            hd_search.querySelector(".input input").focus();
                        }, 100);
                    }
                });
            });

            btnRemove?.forEach((rmvItem) => {
                rmvItem.addEventListener("click", () => {
                    targetItem.classList.remove("active");
                    document.body.classList.remove("no-scroll");
                });
            });
        });
    }

    // toggle active
    const activeBlock = document.querySelectorAll(".activeBlock");
    if (activeBlock) {
        activeBlock.forEach((active) => {
            const activeItem = active.querySelectorAll(".activeItem");
            if (activeItem) {
                activeItem[0].classList.add("active");
                activeItem.forEach((item) => {
                    item.addEventListener("click", () => {
                        activeBlock.forEach((active2) => {
                            active2.querySelectorAll(".activeItem").forEach((item2) => {
                                item2.classList.remove("active");
                            });
                        });

                        item.classList.add("active");
                    });
                });
            }
        });
    }
}
