export default function isotopeModule() {
    $(".grid-js").isotope({
        itemSelector: ".grid-it",
        percentPosition: true,
        layoutMode: "masonry",
        masonry: {
            columnWidth: ".grid-sizer",
        },
    });
}
