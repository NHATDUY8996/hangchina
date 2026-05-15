export default function GalleryModule() {
    $(".gallery").each(function () {
        const $this = $(this);
        const $item = $this.find(".gItem");
        $(function () {
            $this.lightGallery({
                selector: $item,
                thumbnail: true,
                zoom: true,
            });
        });
    });
    const gallery = document.querySelectorAll(".gallery");
    if (gallery) {
        gallery.forEach((items) => {
            const galItem = items.querySelectorAll(".gItem");
            const viewAll = items.querySelector(".view-all");
            viewAll?.addEventListener("click", (e) => {
                e.preventDefault();
                galItem[0].click();
            });
        });
    }
}
