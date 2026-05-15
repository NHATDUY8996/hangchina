export default function handleAside() {
    jQuery(document).ready(function ($) {
        let $tocHeadings = $(".ez-toc-section");
        let $tocItems = $("#ez-toc-container ul li");
        let offSet = $("header").outerHeight() + 50;

        setTimeout(() => {
            $tocHeadings.each(function (index) {
                const $this = $(this);
                let dataId = $this.attr("ez-toc-data-id");

                if (dataId) {
                    $tocItems.eq(index).attr("data-id", dataId);
                }
            });
        }, 100);

        $(window).on("scroll", function () {
            let scrollPosition = $(window).scrollTop();

            $tocHeadings.each(function () {
                let $currentSection = $(this);
                let sectionTop = $currentSection.offset().top - offSet;

                let $nextSection = $tocHeadings.eq($tocHeadings.index($currentSection) + 1);
                let sectionBottom = $nextSection.length ? $nextSection.offset().top - offSet : $(document).height();

                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    let currentId = $currentSection.attr("ez-toc-data-id");

                    $tocItems.removeClass("active");
                    $tocItems.filter('[data-id="' + currentId + '"]').addClass("active");

                    return false;
                }
            });
        });
    });
}
