export default function rellaxModule() {
    // Khởi tạo Rellax

    const rellaxes = document.querySelectorAll(".rellaxJs");

    if (rellaxes) {
        rellaxes.forEach((item) => {
            var rellax = new Rellax(item, {
                speed: 2, // Tốc độ di chuyển
                center: true, // Không căn giữa
                wrapper: null, // Không có phần tử bao bọc
                round: false, // Làm tròn giá trị vị trí
                vertical: true, // Kích hoạt hiệu ứng dọc
                horizontal: false // Vô hiệu hóa hiệu ứng ngang
            });
        })
    }

}