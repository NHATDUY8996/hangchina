export default function magnifyModule() {
    $(document).ready(function () {
        $(".zoomJs").magnify({
            magnifiedWidth: 700,
            magnifiedHeight: 700,
            touchBottomOffset: 90,
        });
    });
}
