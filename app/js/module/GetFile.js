export default function getFile() {
    const fileJs = document.querySelectorAll(".fileJs");
    if (fileJs) {
        fileJs.forEach((fileItem) => {
            const inputFile = fileItem.querySelectorAll('input[type="file"]');

            if (inputFile) {
                for (let i = 0; i < inputFile.length; i++) {
                    const txtElement = document.querySelector('.plc-txt');
                    if (txtElement) {
                        inputFile[i].addEventListener('change', function (e) {
                            if (e.target.files[0]) {
                                txtElement.textContent = e.target.files[0].name;
                            }
                        });
                    }
                }
            }
        })
    }

    const fileJs2 = document.querySelectorAll(".fileJs2");
    if (fileJs2) {
        fileJs2.forEach((fileBlock) => {
            const fileItem = fileBlock.querySelector('input[type=file]');
            const parent = fileItem.parentElement.parentElement;
            const txtElement = document.querySelector('#previewContainer');
            const dropArea = parent.querySelector('.drop-area');

            if (!txtElement) return;

            // Hàm xử lý hiển thị ảnh
            const showPreviewImage = (file) => {
                if (file.type.startsWith("image/")) {
                    const reader = new FileReader();
                    reader.onload = function (event) {
                        const previewContainer = document.createElement("div");
                        previewContainer.classList.add("preview-item");

                        const previewImage = document.createElement("img");
                        previewImage.src = event.target.result;

                        const removeButton = document.createElement("button");
                        removeButton.innerHTML = `<i class="fa-solid fa-xmark"></i>`;
                        removeButton.addEventListener('click', function () {
                            previewContainer.remove();
                        });

                        previewContainer.appendChild(previewImage);
                        previewContainer.appendChild(removeButton);
                        txtElement.appendChild(previewContainer);
                    };
                    reader.readAsDataURL(file);
                }
            };

            // Khi chọn file từ input
            fileItem.addEventListener('change', function (e) {
                if (e.target.files.length > 0) {
                    Array.from(e.target.files).forEach(file => {
                        showPreviewImage(file);
                    });
                }
            });

            // Kéo thả
            if (dropArea) {
                dropArea.addEventListener('dragover', function (e) {
                    e.preventDefault();
                    dropArea.classList.add('drag-over');
                });

                dropArea.addEventListener('dragleave', function () {
                    dropArea.classList.remove('drag-over');
                });

                dropArea.addEventListener('drop', function (e) {
                    e.preventDefault();
                    dropArea.classList.remove('drag-over');

                    const files = e.dataTransfer.files;
                    if (files.length > 0) {
                        Array.from(files).forEach(file => {
                            showPreviewImage(file);
                        });
                    }
                });
            }
        })
    }
}