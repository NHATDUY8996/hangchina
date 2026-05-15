export default function dragScrollModule() {
    // area scroll
    const container = document.querySelector(".areaScrollJs");

    if (container) {
        let isDown = false;
        let startX;
        let scrollLeft;
        let isDraggingAdded = false; // Tránh thêm sự kiện trùng lặp

        // Hàm kiểm tra và thêm/xóa class
        function updateScrollClass() {
            if (container.scrollWidth > container.clientWidth) {
                container.classList.add("is-scroll");
            } else {
                container.classList.remove("is-scroll");
            }
        }

        // Kiểm tra nếu có thể cuộn ngang
        function isScrollable() {
            return container.scrollWidth > container.clientWidth;
        }

        // Thêm sự kiện nếu có thể cuộn
        function addDragScroll() {
            if (!isScrollable() || isDraggingAdded) return;
            isDraggingAdded = true; // Đánh dấu đã thêm sự kiện

            container.addEventListener("mousedown", startDragging);
            container.addEventListener("mouseleave", stopDragging);
            container.addEventListener("mouseup", stopDragging);
            container.addEventListener("mousemove", drag);
        }

        // Xóa sự kiện nếu không cần
        function removeDragScroll() {
            if (!isDraggingAdded) return;
            isDraggingAdded = false; // Đánh dấu đã xóa sự kiện

            container.removeEventListener("mousedown", startDragging);
            container.removeEventListener("mouseleave", stopDragging);
            container.removeEventListener("mouseup", stopDragging);
            container.removeEventListener("mousemove", drag);
        }

        // Khi nhấn chuột
        function startDragging(e) {
            isDown = true;
            container.classList.add("active");
            startX = e.pageX - container.offsetLeft;
            scrollLeft = container.scrollLeft;
        }

        // Khi thả chuột
        function stopDragging() {
            isDown = false;
            container.classList.remove("active");
        }

        // Khi kéo chuột
        function drag(e) {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - container.offsetLeft;
            const walk = (x - startX) * 2; // Điều chỉnh tốc độ kéo
            container.scrollLeft = scrollLeft - walk;
        }

        // Cập nhật khi load trang & resize
        function updateScroll() {
            updateScrollClass();
            if (isScrollable()) {
                addDragScroll();
            } else {
                removeDragScroll();
            }
        }

        // Gọi hàm kiểm tra ban đầu
        updateScroll();

        // Lắng nghe sự kiện resize để kiểm tra lại
        window.addEventListener("resize", updateScroll);
    }
}
