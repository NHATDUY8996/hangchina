export default function CountUpModule() {
    try {
        const getAllcountDown = document.querySelectorAll(".countDown");
        if (!getAllcountDown) return;
        getAllcountDown.forEach((element) => {
            const countDownClock = () => {
                const eventDate = element.dataset.time;
                const eventDateParts = eventDate.split("/"); // Chia chuỗi ngày thành các phần
                const targetDate = new Date(eventDateParts[2], eventDateParts[1] - 1, eventDateParts[0], 23, 59, 59);
                const d = element;

                const daysElement = d.querySelector(".days");
                const hoursElement = d.querySelector(".hours");
                const minutesElement = d.querySelector(".minutes");
                const secondsElement = d.querySelector(".seconds");
                let countdown;

                updateDataTime(); // Cập nhật giá trị data-time ngay từ đầu
                timer(); // Bắt đầu countdown

                function updateDataTime() {
                    const now = new Date();
                    const timeDifference = Math.floor((targetDate - now) / (1000 * 60 * 60 * 24)); // Tính số ngày còn lại

                    // Cập nhật giá trị cho data-time
                    element.dataset.time = timeDifference.toString();
                }

                function timer() {
                    countdown = setInterval(() => {
                        const now = new Date();
                        const timeDifference = targetDate - now;

                        if (timeDifference <= 0) {
                            clearInterval(countdown);
                            return;
                        }

                        displayTimeLeft(timeDifference);
                    }, 1000);
                }

                function displayTimeLeft(timeDifference) {
                    const totalSeconds = Math.floor(timeDifference / 1000);
                    const totalDays = Math.floor(totalSeconds / (3600 * 24));
                    const remainingSeconds = totalSeconds % (3600 * 24);
                    const totalHours = Math.floor(remainingSeconds / 3600);
                    const remainingMinutes = remainingSeconds % 3600;
                    const totalMinutes = Math.floor(remainingMinutes / 60);
                    const remainingSecondsOutput = remainingMinutes % 60;

                    daysElement.textContent = totalDays;
                    hoursElement.textContent = totalHours;
                    minutesElement.textContent = totalMinutes;
                    secondsElement.textContent = remainingSecondsOutput < 10 ? `0${remainingSecondsOutput}` : remainingSecondsOutput;
                }
            };

            countDownClock();
        });
    } catch (error) {
        console.log(error);
    }
}
