const pages = document.getElementById("pages");
const openLetter = document.getElementById("openLetter");
const stars = document.getElementById("stars");

for (let i = 0; i < 85; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.opacity = 0.25 + Math.random() * 0.75;
    stars.appendChild(star);
}

openLetter.addEventListener("click", function () {
    pages.classList.add("show-letter");

    setTimeout(function () {
        document.querySelector(".letter-page").scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 250);
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        pages.classList.remove("show-letter");
    }
});
