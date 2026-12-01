
// ==========================================
// EMAILJS CONFIGURATION
// ==========================================

const EMAILJS_PUBLIC_KEY = "X_F_X1qJWAYMoi_ZA";
const EMAILJS_SERVICE_ID = "service_d8pdzge";
const EMAILJS_TEMPLATE_ID = "template_nb5ya4k";

// Initialize EmailJS
emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY
});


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

// NEW: Calendar and time inputs
const datePicker = document.getElementById("datePicker");
const timePicker = document.getElementById("timePicker");

const finalMessage = document.getElementById("finalMessage");

const heartsContainer = document.getElementById("heartsContainer");
const celebrationLayer = document.getElementById("celebrationLayer");

const restartBtn = document.getElementById("restartBtn");


// ==========================================
// CHECK REQUIRED ELEMENTS
// ==========================================

if (!datePicker || !timePicker) {
    console.error(
        "Date picker or time picker is missing. Check your HTML IDs."
    );
}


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

// Prevent selecting dates in the past
if (datePicker) {
    datePicker.min = getLocalDateString();
}


// ==========================================
// EMAILJS NOTIFICATION FUNCTION
// ==========================================

let notificationSent = false;

async function sendNotification(
    response,
    message,
    dateIdea = "Not applicable",
    selectedDate = "Not applicable",
    selectedTime = "Not applicable"
) {

    if (notificationSent) {
        return false;
    }

    // Prevent duplicate clicks while sending
    notificationSent = true;

    const templateParams = {

        response: response,
        message: message,
        date_idea: dateIdea,
        selected_date: selectedDate,
        selected_time: selectedTime,
        sent_at: new Date().toLocaleString()

    };

    try {

        await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            templateParams
        );

        console.log("Email notification sent successfully!");

        return true;

    } catch (error) {

        notificationSent = false;

        console.error("EMAILJS ERROR:", error);
        console.error("ERROR TEXT:", error.text);
        console.error("ERROR STATUS:", error.status);

        alert(
            "Email failed!\n" +
            "Status: " + (error.status || "Unknown") +
            "\nReason: " +
            (error.text || error.message || error)
        );

        return false;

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

    }, 900);

});


// ==========================================
// FLOATING HEARTS
// ==========================================

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.textContent = ["❤️", "💕", "💗", "💖", "💘"][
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


// ==========================================
// YES BUTTON
// ==========================================

yesBtn.addEventListener("click", () => {

    // Prevent multiple YES clicks
    if (yesBtn.disabled) {
        return;
    }

    launchConfetti();

    document.getElementById("dateMessage").textContent =
        "Jiya said yes! Okay, this just got exciting. 💗";

    setTimeout(() => {

        showScreen(dateScreen);

    }, 400);

});


// ==========================================
// NO BUTTON
// ==========================================

let noClickCount = 0;

const noMessages = [

    "Are you sure? 🥺",
    "Really sure? 😭",
    "No worries, Jiya ❤️"

];

noBtn.addEventListener("click", async () => {

    if (noClickCount >= noMessages.length) {
        return;
    }

    responseMessage.textContent = noMessages[noClickCount];

    noClickCount++;

    if (noClickCount === noMessages.length) {

        noBtn.disabled = true;
        yesBtn.disabled = true;

        responseMessage.textContent =
            "Thank you for being honest. No pressure at all. ❤️";

        // Send final NO notification
        await sendNotification(

            "NO - Invitation Declined",

            "Jiya has declined the date invitation.",

            "Not applicable",

            "Not applicable",

            "Not applicable"

        );

    }

});


// ==========================================
// CONFETTI CELEBRATION
// ==========================================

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


// ==========================================
// DATE SELECTION
// ==========================================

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


// ==========================================
// CUSTOM DATE IDEA
// ==========================================

customDate.addEventListener("input", () => {

    if (customDate.value.trim() !== "") {

        selectedDate = "";

        dateOptions.forEach(item => {

            item.classList.remove("selected");

        });

    }

});


// ==========================================
// CONFIRM DATE AND TIME
// ==========================================

confirmDateBtn.addEventListener("click", async () => {

    const customChoice = customDate.value.trim();

    const finalChoice = customChoice || selectedDate;

    const chosenDate = datePicker.value;

    const chosenTime = timePicker.value;


    // Validate date idea
    if (!finalChoice) {

        alert("Please choose a date idea first! ❤️");

        return;

    }


    // Validate calendar date
    if (!chosenDate) {

        alert("Please select your date on the calendar! ❤️");

        return;

    }


    // Validate selected time
    if (!chosenTime) {

        alert("Please select a time for our date! ❤️");

        return;

    }


    // Prevent past dates
    if (chosenDate < getLocalDateString()) {

        alert("Please select a future date! ❤️");

        return;

    }


    // Prevent double submission
    if (notificationSent || confirmDateBtn.disabled) {
        return;
    }

    confirmDateBtn.disabled = true;


    // Format date and time for display
    const formattedDate = new Date(
        chosenDate + "T" + chosenTime
    ).toLocaleString([], {

        dateStyle: "long",
        timeStyle: "short"

    });


    // Display confirmation
    finalMessage.textContent =
        `Our date plan: ${finalChoice} on ${formattedDate}! I can't wait, Jiya! ❤️`;


    showScreen(confirmationScreen);

    launchConfetti();


    // Send YES email with date and time
    await sendNotification(

        "YES - Invitation Accepted ❤️",

        "Jiya accepted the invitation and confirmed the date!",

        finalChoice,

        chosenDate,

        chosenTime

    );


    confirmDateBtn.disabled = false;

});


// ==========================================
// RESTART WEBSITE
// ==========================================

restartBtn.addEventListener("click", () => {

    selectedDate = "";

    noClickCount = 0;

    notificationSent = false;

    responseMessage.textContent = "";

    customDate.value = "";

    datePicker.value = "";

    timePicker.value = "";

    noBtn.disabled = false;

    yesBtn.disabled = false;

    confirmDateBtn.disabled = false;


    // Clear selected date idea
    dateOptions.forEach(option => {

        option.classList.remove("selected");

    });


    // Reset envelope
    envelope.classList.remove("open");


    // Reset invitation message
    document.getElementById("dateMessage").textContent =
        "This just made my day! Now let's plan our date.";


    showScreen(envelopeScreen);

});
