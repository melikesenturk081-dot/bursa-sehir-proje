let i = 0;
const imgs = document.querySelectorAll(".slaytana img");

setInterval(() => {
    imgs[i].classList.remove("active");
    i = (i + 1) % imgs.length;
    imgs[i].classList.add("active");
}, 2000);
