// Get HTML elements

const envelopeScreen = document.getElementById("envelopeScreen");
const invitationScreen = document.getElementById("invitationScreen");
const dateScreen = document.getElementById("dateScreen");
const confirmationScreen = document.getElementById("confirmationScreen");

const envelope = document.getElementById("envelope");
const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const responseMessage = document.getElementById("responseMessage");

const customDate = document.getElementById("customDate");
const confirmDateBtn = document.getElementById("confirmDateBtn");

const finalMessage = document.getElementById("finalMessage");

const heartsContainer = document.getElementById("heartsContainer");
const celebrationLayer = document.getElementById("celebrationLayer");

const restartBtn = document.getElementById("restartBtn");


// Screen navigation

function showScreen(screen) {

    document.querySelectorAll(".screen").forEach(item => {
        item.classList.remove("active");
    });

    screen.classList.add("active");

}


// Open envelope

openEnvelopeBtn.addEventListener("click", () => {

    envelope.classList.add("open");

    openEnvelopeBtn.disabled = true;

    setTimeout(() => {

        showScreen(invitationScreen);

        openEnvelopeBtn.disabled = false;

    }, 900);

});


// Floating hearts

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = ["❤️", "💕", "💗", "💖", "💘"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 700);


// YES button

yesBtn.addEventListener("click", () => {

    launchConfetti();

    document.getElementById("dateMessage").textContent =
        "Jiya said yes! Okay, this just got exciting. 💗";

    setTimeout(() => {

        showScreen(dateScreen);

    }, 400);

});


// NO button

let noClickCount = 0;

const noMessages = [
    "Are you sure? 🥺",
    "Really sure? 😭",
    "No worries, Jiya ❤️"
];

noBtn.addEventListener("click", () => {

    if (noClickCount < noMessages.length) {

        responseMessage.textContent = noMessages[noClickCount];

        noClickCount++;

    }

    if (noClickCount === noMessages.length) {

        noBtn.disabled = true;
        yesBtn.disabled = true;

        responseMessage.textContent =
            "Thank you for being honest. No pressure at all. ❤️";

    }

});


// Confetti celebration

function launchConfetti() {

    const colors = [
        "#ff4f87",
        "#ffb703",
        "#fb5607",
        "#8338ec",
        "#3a86ff",
        "#ff006e"
    ];

    for (let i = 0; i < 120; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti-piece");

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        piece.style.animationDelay =
            Math.random() * 0.8 + "s";

        celebrationLayer.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 6000);

    }

}


// Date selection

let selectedDate = "";

const dateOptions = document.querySelectorAll(".date-option");

dateOptions.forEach(option => {

    option.addEventListener("click", () => {

        dateOptions.forEach(item => {
            item.classList.remove("selected");
        });

        option.classList.add("selected");

        selectedDate = option.dataset.date;

        customDate.value = "";

    });

});


// Custom date selection

customDate.addEventListener("input", () => {

    if (customDate.value.trim() !== "") {

        selectedDate = "";

        dateOptions.forEach(item => {
            item.classList.remove("selected");
        });

    }

});


// Confirm date

confirmDateBtn.addEventListener("click", () => {

    const customChoice = customDate.value.trim();

    const finalChoice = customChoice || selectedDate;

    if (!finalChoice) {

        alert("Please choose a date idea first! ❤️");

        return;

    }

    finalMessage.textContent =
        `Our date plan: ${finalChoice}! I can't wait, Jiya! ❤️`;

    showScreen(confirmationScreen);

    launchConfetti();

});


// Restart website

restartBtn.addEventListener("click", () => {

    selectedDate = "";
    noClickCount = 0;

    responseMessage.textContent = "";

    customDate.value = "";

    noBtn.disabled = false;
    yesBtn.disabled = false;

    dateOptions.forEach(option => {
        option.classList.remove("selected");
    });

    envelope.classList.remove("open");

    document.getElementById("dateMessage").textContent =
        "This just made my day! Now let's plan our date.";

    showScreen(envelopeScreen);

});