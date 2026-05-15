export default function backToTop() {
    // back to top

    const btnToTop = document.querySelector(".backToTop");
    if (btnToTop) {
        function showBtnToTop() {
            if (window.scrollY > 10) {
                btnToTop.classList.add("active");
            } else {
                btnToTop.classList.remove("active");
            }
        }
        showBtnToTop();
        window.addEventListener("scroll", showBtnToTop);
        btnToTop.addEventListener("click", function () {
            document.body.scrollTop = 0;
            document.documentElement.scrollTop = 0;
        });
    }

    // backtotop
    setTimeout(() => {
        const btt = document.querySelector(".backToTop");
        if (!btt) return;

        const progressBar = document.querySelector(".progress-bar");
        const btn = document.getElementById("totop-btn");

        // Lấy chiều dài path thật
        const pathLength = progressBar.getTotalLength();
        progressBar.style.strokeDasharray = pathLength;
        progressBar.style.strokeDashoffset = pathLength;

        function updateProgress() {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;

            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

            const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;

            const dashOffset = pathLength * (1 - progress);
            progressBar.style.strokeDashoffset = dashOffset;

            // Show / hide button
            btn.classList.toggle("show", scrollTop > 200);
        }

        window.addEventListener("scroll", updateProgress);
        window.addEventListener("resize", updateProgress);

        btn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        updateProgress(); // init lần đầu
    }, 50);
}
