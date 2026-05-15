export default function videoModule() {
    const videoBlock = document.querySelectorAll(".videoJS");
    const explore = document.querySelector(".explore");
    if (videoBlock) {
        videoBlock.forEach((videoItem) => {
            // const videoFile = videoItem.querySelector(".video-file")
            // const videoIfame = videoItem.querySelector(".video-iframe");
            const btnPlays = videoItem.querySelectorAll(".btnVideo");
            const videoEle = videoItem.querySelector("video");
            const iframe = videoItem.querySelector("iframe");
            if (videoEle) {
                btnPlays.forEach(btnPlay => {
                    btnPlay.addEventListener("click", (e) => {
                        e.preventDefault();
                        if (videoEle.paused) {
                            videoEle.play();
                            videoItem.classList.add("hidden");
                            videoItem.classList.add("hidden-2");
                            explore.classList.add("active");
                        } else {
                            videoEle.pause();
                            videoItem.classList.remove("hidden");
                            explore.classList.remove("active");
                        }
                    })
                });

                videoEle.addEventListener("ended", () => {
                    setTimeout(() => {
                        videoEle.currentTime = 0;
                        videoItem.classList.remove("hidden");
                        videoItem.classList.remove("hidden-2");
                        explore.classList.remove("active");
                    }, 100);
                })
            }
            if (iframe) {
                let src = iframe ? iframe.src : "";
                videoItem.addEventListener("click", (e) => {
                    e.preventDefault();
                    videoItem.classList.add("hidden");
                    videoItem.classList.add("hidden-2");
                    if (iframe && !iframe.src.includes("mute=1&autoplay=1")) {
                        iframe.src =
                            src +
                            (src.indexOf("?") !== -1 ? "&" : "?") +
                            "mute=1&autoplay=1";
                    }
                })
            }
        })
    }
}