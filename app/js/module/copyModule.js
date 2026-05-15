export default function copyModule() {
    const copyBtn = document.querySelector(".copyJS");
    if (copyBtn) {
        const copyTxt = copyBtn.querySelector(".txt");
        copyBtn.addEventListener("click", () => {
            copyUrl();
        });

        function copyUrl() {
            const url = window.location.href; // Lấy URL hiện tại
            navigator.clipboard.writeText(url).then(() => {
                copyBtn.classList.add("active");
                setTimeout(() => {
                    copyBtn.classList.remove("active");
                }, 500);
            });
        }
    }

    // lấy link
    function ShareSocial() {
        jQuery(document).ready(function ($) {
            // Copy link bài viết
            const coppyLink = $(".icon-coppy-link");
            if (!coppyLink.length) return;

            coppyLink.on("click", function (e) {
                e.preventDefault();
                const urlToCopy = window.location.href;
                navigator.clipboard.writeText(urlToCopy).then(
                    function () {
                        coppyLink.addClass("active");
                        setTimeout(() => {
                            coppyLink.removeClass("active");
                        }, 1000);
                    },
                    function (err) {
                        console.error("Lỗi khi sao chép liên kết:", err);
                    },
                );
            });
        });
    }
    ShareSocial();
}
