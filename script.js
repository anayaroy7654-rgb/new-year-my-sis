const pages = document.getElementById("pages");
const openButton = document.getElementById("openButton");
const stars = document.getElementById("stars");
const letterMusic = document.getElementById("letterMusic");
const musicStatus = document.getElementById("musicStatus");

letterMusic.volume = 0.25;

function playMusic() {
    letterMusic.play()
        .then(() => {
            musicStatus.textContent = "Background music is playing.";
        })
        .catch((error) => {
            musicStatus.textContent = "Music could not play. Check your browser audio settings.";
            console.error("Could not play the supplied song.", error);
        });
}

for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.animationDuration = (2 + Math.random() * 3) + "s";

    stars.appendChild(star);
}

openButton.addEventListener("click", function () {
    pages.classList.add("next");
    document.querySelector(".second-page").scrollTop = 0;
    playMusic();
});

function createHeart() {
    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.5 ? "♡" : "✦";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-25px";
    heart.style.fontSize = (12 + Math.random() * 15) + "px";
    heart.style.animationDuration = (6 + Math.random() * 4) + "s";

    stars.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 900);

const heartStyle = document.createElement("style");

heartStyle.textContent = `
    .floating-heart {
        position: absolute;
        color: #ffc3df;
        opacity: 0;
        pointer-events: none;
        animation: floatingUp linear forwards;
    }

    @keyframes floatingUp {
        0% {
            transform: translateY(0) rotate(0);
            opacity: 0;
        }

        15% {
            opacity: .8;
        }

        100% {
            transform: translateY(-110vh) rotate(180deg);
            opacity: 0;
        }
    }
`;

document.head.appendChild(heartStyle);
