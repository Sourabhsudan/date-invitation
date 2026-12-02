
// ==========================================
// EMAILJS CONFIGURATION
// ==========================================

const EMAILJS_PUBLIC_KEY = "X_F_X1qJWAYMoi_ZA";
const EMAILJS_SERVICE_ID = "service_d8pdzge";
const EMAILJS_TEMPLATE_ID = "template_nb5ya4k";

if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });
}


// ==========================================
// GET HTML ELEMENTS
// ==========================================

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

const datePicker = document.getElementById("datePicker");
const timePicker = document.getElementById("timePicker");

const finalMessage = document.getElementById("finalMessage");

const heartsContainer = document.getElementById("heartsContainer");
const celebrationLayer = document.getElementById("celebrationLayer");

const restartBtn = document.getElementById("restartBtn");

const dateOptions = document.querySelectorAll(".date-option");


// ==========================================
// APPLICATION STATE
// ==========================================

let selectedDate = "";
let notificationSent = false;
let notificationPending = false;
let invitationAnswered = false;
let dateConfirmed = false;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// ==========================================
// LOCAL DATE FUNCTION
// ==========================================

function getLocalDateString() {

    const now = new Date();

    const localDate = new Date(
        now.getTime() - now.getTimezoneOffset() * 60000
    );

    return localDate.toISOString().split("T")[0];

}

datePicker.min = getLocalDateString();


// ==========================================
// EMAILJS NOTIFICATION
// ==========================================

async function sendNotification(
    response,
    message,
    dateIdea = "Not applicable",
    selectedDate = "Not applicable",
    selectedTime = "Not applicable"
) {

    if (notificationSent || notificationPending) {
        return false;
    }

    notificationPending = true;

    const templateParams = {

        response: response,
        message: message,
        date_idea: dateIdea,
        selected_date: selectedDate,
        selected_time: selectedTime,
        sent_at: new Date().toLocaleString()

    };

    try {

        if (typeof emailjs === "undefined") {
            throw new Error("EmailJS could not be loaded.");
        }

        await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            templateParams
        );

        notificationSent = true;

        console.log("Email notification sent successfully!");

        return true;

    } catch (error) {

        console.error("EmailJS error:", error);

        return false;

    } finally {

        notificationPending = false;

    }

}


// ==========================================
// SCREEN NAVIGATION
// ==========================================

function showScreen(screen) {

    document.querySelectorAll(".screen").forEach(item => {

        item.classList.remove("active");

    });

    screen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


// ==========================================
// OPEN ENVELOPE
// ==========================================

openEnvelopeBtn.addEventListener("click", () => {

    envelope.classList.add("open");

    openEnvelopeBtn.disabled = true;

    setTimeout(() => {

        showScreen(invitationScreen);

        openEnvelopeBtn.disabled = false;

    }, reducedMotion.matches ? 0 : 900);

});


// ==========================================
// FLOATING HEARTS
// ==========================================

function createHeart() {

    if (reducedMotion.matches || document.hidden) {
        return;
    }

    const heart = document.createElement("div");

    heart.classList.add("heart");

    const heartEmojis = [
        "❤️", "💕", "💗", "💖", "💘"
    ];

    heart.textContent = heartEmojis[
        Math.floor(Math.random() * heartEmojis.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}

setInterval(createHeart, 700);


// ==========================================
// YES BUTTON
// ==========================================

yesBtn.addEventListener("click", () => {

    if (invitationAnswered) {
        return;
    }

    invitationAnswered = true;

    yesBtn.disabled = true;
    noBtn.disabled = true;

    responseMessage.textContent =
        "You've just made me smile! 🥰";

    launchConfetti();

    // Preserve the romantic dateMessage from HTML.

    setTimeout(() => {

        datePicker.min = getLocalDateString();

        showScreen(dateScreen);

    }, reducedMotion.matches ? 0 : 400);

});


// ==========================================
// NO BUTTON
// ==========================================

noBtn.addEventListener("click", async () => {

    if (invitationAnswered) {
        return;
    }

    invitationAnswered = true;

    noBtn.disabled = true;
    yesBtn.disabled = true;

    responseMessage.textContent =
        "That's okay, Jiya. ❤️\n\n" +
        "I respect your answer. I just wanted to do " +
        "something special for you, and I hope this " +
        "little surprise made you smile.\n\n" +
        "No pressure, no awkwardness. 😊";

    responseMessage.style.whiteSpace = "pre-line";

    const sent = await sendNotification(

        "NO - Invitation Declined",

        "Jiya has declined the date invitation."

    );

    if (!sent) {

        responseMessage.textContent +=
            "\n\nYour response couldn't be delivered. " +
            "You don't need to answer again.";

    }

});


// ==========================================
// CONFETTI CELEBRATION
// ==========================================

function launchConfetti() {

    if (reducedMotion.matches) {
        return;
    }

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

        piece.style.left =
            Math.random() * 100 + "vw";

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


// ==========================================
// DATE SELECTION
// ==========================================

dateOptions.forEach(option => {

    option.addEventListener("click", () => {

        dateOptions.forEach(item => {

            item.classList.remove("selected");

            item.setAttribute("aria-pressed", "false");

        });

        option.classList.add("selected");

        option.setAttribute("aria-pressed", "true");

        selectedDate = option.dataset.date;

        customDate.value = "";

    });

});


// ==========================================
// CUSTOM DATE IDEA
// ==========================================

customDate.addEventListener("input", () => {

    if (customDate.value.trim() !== "") {

        selectedDate = "";

        dateOptions.forEach(item => {

            item.classList.remove("selected");

            item.setAttribute("aria-pressed", "false");

        });

    }

});


// ==========================================
// CONFIRM DATE AND TIME
// ==========================================

confirmDateBtn.addEventListener("click", async () => {

    if (
        dateConfirmed ||
        notificationPending ||
        confirmDateBtn.disabled
    ) {
        return;
    }

    const customChoice = customDate.value.trim();

    const finalChoice = customChoice || selectedDate;

    const chosenDate = datePicker.value;

    const chosenTime = timePicker.value;


    // Validate date idea

    if (!finalChoice) {

        alert(
            "Choose something you'd love to do together! ❤️"
        );

        return;

    }


    // Validate calendar date

    if (!chosenDate) {

        alert(
            "Please choose a date that works for you. ❤️"
        );

        datePicker.focus();

        return;

    }


    // Validate time

    if (!chosenTime) {

        alert(
            "What time would be perfect for you? ❤️"
        );

        timePicker.focus();

        return;

    }


    // Prevent past dates and times

    const chosenDateTime = new Date(
        chosenDate + "T" + chosenTime
    );

    if (
        Number.isNaN(chosenDateTime.getTime()) ||
        chosenDateTime <= new Date()
    ) {

        alert(
            "Please choose a date and time in the future. ❤️"
        );

        return;

    }


    // Prevent duplicate submissions

    confirmDateBtn.disabled = true;

    confirmDateBtn.textContent =
        "Saving Our Little Date... 💕";


    // Send final YES notification

    const sent = await sendNotification(

        "YES - Invitation Accepted ❤️",

        "Jiya accepted the invitation and confirmed the date!",

        finalChoice,

        chosenDate,

        chosenTime

    );


    // Handle email failure

    if (!sent) {

        confirmDateBtn.disabled = false;

        confirmDateBtn.textContent =
            "Confirm Our Date ❤️";

        alert(
            "Something went wrong while saving our date. " +
            "Could you try again? ❤️"
        );

        return;

    }

    dateConfirmed = true;


    // Format date and time

    const formattedDate = chosenDateTime.toLocaleDateString(
        "en-CA",
        {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );

    const formattedTime = chosenDateTime.toLocaleTimeString(
        "en-CA",
        {
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        }
    );


    // Display romantic confirmation

    finalMessage.textContent =

        "Our little date is planned! 🥰\n\n" +

        "💕 Date idea: " + finalChoice + "\n" +

        "📅 " + formattedDate + "\n" +

        "⏰ " + formattedTime + "\n\n" +

        "I can't wait to see you, Jiya! ❤️";

    finalMessage.style.whiteSpace = "pre-line";

    showScreen(confirmationScreen);

    launchConfetti();

});


// ==========================================
// READ LETTER AGAIN
// ==========================================

restartBtn.addEventListener("click", () => {

    if (notificationPending) {
        return;
    }

    // Allow her to read the letter again
    // without sending another email.

    envelope.classList.remove("open");

    responseMessage.textContent =
        "Our little date is already planned. " +
        "Looking forward to seeing you! ❤️";

    yesBtn.disabled = true;

    noBtn.disabled = true;

    showScreen(envelopeScreen);

});
