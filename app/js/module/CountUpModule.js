export default function CountUpModule() {
    let counterBlocks = document.querySelectorAll(".counter-js");
    if (counterBlocks) {
        counterBlocks.forEach((counterBlock) => {
            let triggered = false;

            function handleScroll() {
                const rect = counterBlock.getBoundingClientRect();
                const windowHeight = window.innerHeight;

                // Khi phần tử xuất hiện ít nhất 150px trong vùng nhìn thấy
                if (!triggered && rect.top < windowHeight - 150) {
                    $(counterBlock)
                        .find(".numb-count")
                        .each(function () {
                            let $this = $(this);
                            let countTo = parseInt($this.attr("data-count"));
                            $({
                                countNum: 0,
                            }).animate(
                                {
                                    countNum: countTo,
                                },
                                {
                                    duration: 4000,
                                    easing: "swing",
                                    step: function (now) {
                                        $this.text(Math.floor(now));
                                    },
                                    complete: function () {
                                        $this.text(countTo);
                                    },
                                }
                            );
                        });
                    triggered = true;
                }
            }

            // Gọi 1 lần khi load và mỗi khi scroll
            window.addEventListener("scroll", handleScroll);
            handleScroll();
        });
    }
}
