export default function collapseModule() {
    const clBlock = document.querySelectorAll(".collapseBlock");
    if (clBlock) {
        clBlock.forEach((item) => {
            const clBody = item.querySelectorAll('.collapseBody');
            const clItems = item.querySelectorAll('.collapseItem')
            if (clBody) {
                $(clBody[0]).stop().slideDown();
                clBody[0].parentElement.classList.add("active");
            }
            if (clItems) {
                clItems.forEach(item => {
                    if (item.classList.contains('active')) {
                        const body = item.querySelector(".collapseBody")
                        $(body).stop().slideDown();
                    }
                })
            }
            const head = item.querySelectorAll('.collapseHead');
            head.forEach(item => {
                item.addEventListener('click', () => {
                    clBody.forEach(item => {
                        $(item).stop().slideUp();
                    })
                    clItems.forEach(item => {
                        $(item).removeClass("active");
                    })
                    const body = item.parentElement.querySelector(".collapseBody")
                    if (body.style.display == "none" || body.style.display == "") {
                        $(body).stop().slideDown();
                        $(item.parentElement).addClass("active");
                    } else {
                        $(body).stop().slideUp();
                        $(item.parentElement).removeClass("active");
                    }
                })
            })
        });
    }
}