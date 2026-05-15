export default function lovomotiveModule() {
    const scroll = new LocomotiveScroll({
        el: document.querySelector("[data-scroll-container]"),
        smooth: true,
        tablet: {
            smooth: true,
            breakpoint: 768,
        },
        smartphone: {
            smooth: true,
        },
        lerp: 0.05,
    });

    // data-section: cho section
    // data-scroll: chỗ cần scroll
    // data-scroll-speed: "1"
    // data-scroll-delay: "1"
    // data-scroll-sticky
    // data-scroll-target: "class / id"
    // data-scroll-postion: "bottom/top"
}
