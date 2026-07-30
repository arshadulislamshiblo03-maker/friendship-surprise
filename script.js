// ===============================
// noha apa valo hoye jaben
// For: NOHA apa❤️
// From: apner okajer bondhu
// ===============================

// Elements
const giftBox = document.getElementById("giftBox");
const welcome = document.getElementById("welcome");
const surprise = document.getElementById("surprise");
const typing = document.getElementById("typing");
const musicBtn = document.getElementById("musicBtn");
const music = document.getElementById("bgMusic");

// ----------------------
// Typewriter Effect
// ----------------------

const message =
"Someone special has a surprise waiting for you... 💙";

let index = 0;

function typeWriter() {

    if (index < message.length) {

        typing.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter, 45);

    }

}

typeWriter();

// ----------------------
// Gift Click
// ----------------------

giftBox.addEventListener("click", () => {

    giftBox.classList.add("open");

    launchConfetti();

    createHearts();

    setTimeout(() => {

        welcome.style.display = "none";

        surprise.classList.remove("hidden");

        launchFireworks();

    }, 1500);

});

// ----------------------
// Music
// ----------------------

musicBtn.addEventListener("click", () => {

    if (music.paused) {

        music.play();

        musicBtn.innerHTML = "⏸ Pause Music";

    } else {

        music.pause();

        musicBtn.innerHTML = "🎵 Play Music";

    }

});

// ----------------------
// Floating Hearts
// ----------------------

function createHearts() {

    for (let i = 0; i < 40; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "💖";

        heart.style.position = "fixed";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.top = "100vh";

        heart.style.fontSize = (20 + Math.random() * 20) + "px";

        heart.style.pointerEvents = "none";

        heart.style.transition = "4s linear";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.style.transform =

                "translateY(-120vh) rotate(720deg)";

            heart.style.opacity = "0";

        }, 50);

        setTimeout(() => {

            heart.remove();

        }, 4200);

    }

}

// ----------------------
// Confetti
// ----------------------

function launchConfetti() {

    if (typeof confetti !== "function") return;

    confetti({

        particleCount: 180,

        spread: 100,

        origin: { y: 0.6 }

    });

}

// ----------------------
// Fireworks
// ----------------------

function launchFireworks() {

    if (typeof confetti !== "function") return;

    let duration = 4000;

    let end = Date.now() + duration;

    let interval = setInterval(() => {

        if (Date.now() > end) {

            clearInterval(interval);

            return;

        }

        confetti({

            particleCount: 20,

            angle: 60,

            spread: 70,

            origin: {

                x: Math.random(),

                y: Math.random() * 0.5

            }

        });

        confetti({

            particleCount: 20,

            angle: 120,

            spread: 70,

            origin: {

                x: Math.random(),

                y: Math.random() * 0.5

            }

        });

    }, 250);

}

// ----------------------
// Welcome Animation
// ----------------------

window.onload = () => {

    welcome.animate(

        [

            { opacity: 0, transform: "translateY(30px)" },

            { opacity: 1, transform: "translateY(0px)" }

        ],

        {

            duration: 1000,

            fill: "forwards"

        }

    );

};
