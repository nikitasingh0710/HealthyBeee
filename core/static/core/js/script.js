
let selectedMood = null;

/* Elements */
const moodButtons = document.querySelectorAll(".mood-button");
const saveMoodButton = document.getElementById("saveMoodButton");
const moodMessage = document.getElementById("moodMessage");

const chatInput = document.getElementById("chatInput");
const sendChatButton = document.getElementById("sendChatButton");
const chatMessages = document.getElementById("chatMessages");

const positiveThoughtButton = document.getElementById("positiveThoughtButton");
const positiveThoughtMessage = document.getElementById("positiveThoughtMessage");

const waterReminderButton = document.getElementById("waterReminderButton");
const waterReminderMessage = document.getElementById("waterReminderMessage");


/* Select Mood */
moodButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        moodButtons.forEach(function(otherButton) {
            otherButton.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedMood = button.dataset.mood;
    });
});


/* Get CSRF Token */
function getCookie(name) {
    let cookieValue = null;

    if (document.cookie && document.cookie !== "") {
        const cookies = document.cookie.split(";");

        for (let cookie of cookies) {
            cookie = cookie.trim();

            if (cookie.startsWith(name + "=")) {
                cookieValue = decodeURIComponent(
                    cookie.substring(name.length + 1)
                );
                break;
            }
        }
    }

    return cookieValue;
}


/* Save Mood */
if (saveMoodButton && moodMessage) {

    saveMoodButton.addEventListener("click", function() {

        if (selectedMood === null) {
            moodMessage.textContent = "Please select your mood first.";
            return;
        }

        fetch("/save-mood/", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "X-CSRFToken": getCookie("csrftoken")
            },
            body: "mood=" + encodeURIComponent(selectedMood)
        })

        .then(function(response) {
            return response.json();
        })

        .then(function(data) {

            if (data.success) {
                moodMessage.textContent =
                    "Thank you for sharing. Your mood has been saved 🐝";
            } else {
                moodMessage.textContent =
                    "Something went wrong. Please try again.";
            }

        })

        .catch(function(error) {
            console.error("Error:", error);

            moodMessage.textContent =
                "Could not save your mood. Please try again.";
        });

    });
}


/* HealthyBee Chat */
function sendChatMessage() {

    const message = chatInput.value.trim();

    if (message === "") return;

    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = "You: " + message;

    chatMessages.appendChild(userMessage);

    const beeReply = document.createElement("div");
    beeReply.className = "bee-message";

    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {

        beeReply.textContent =
            "🐝 Hello! I'm happy to chat with you.";

    } else if (lowerMessage.includes("happy")) {

        beeReply.textContent =
            "🐝 That's lovely to hear! Keep enjoying your day.";

    } else if (lowerMessage.includes("sad") || lowerMessage.includes("upset")) {

        beeReply.textContent =
            "🐝 I'm sorry you're having a difficult moment. You can talk about what's bothering you.";

    } else if (lowerMessage.includes("stress")) {

        beeReply.textContent =
            "🐝 Take a small pause and breathe slowly. I'm here to listen.";

    } else if (lowerMessage.includes("thank")) {

        beeReply.textContent =
            "🐝 You're welcome! I'm happy to listen.";

    } else {

        beeReply.textContent =
            "🐝 Thanks for sharing that with me. Tell me more if you'd like.";
    }

    chatMessages.appendChild(beeReply);

    chatInput.value = "";
    chatInput.focus();

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


/* Chat Events */
if (sendChatButton && chatInput && chatMessages) {

    sendChatButton.addEventListener("click", sendChatMessage);

    chatInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            sendChatMessage();
        }

    });
}


/* Positive Thoughts */
const positiveThoughts = [

    "You don't have to do everything at once. One small step is enough. 🌻",

    "Your feelings matter. Remember to be kind to yourself. 💛",

    "Progress can be slow and still be meaningful. 🐝",

    "You deserve patience and kindness, including from yourself. 🌸",

    "A difficult moment does not define your whole day. ☀️",

    "It's okay to take a break when you need one. 🌿",

    "Believe in yourself. Every small effort counts! ⭐",

    "It's okay to ask someone you trust for support. 💛"

];


if (positiveThoughtButton && positiveThoughtMessage) {

    positiveThoughtButton.addEventListener("click", function() {

        const randomIndex = Math.floor(
            Math.random() * positiveThoughts.length
        );

        positiveThoughtMessage.textContent =
            positiveThoughts[randomIndex];

    });

}


/* Daily Water Reminder */

let waterReminderInterval = null;

if (waterReminderButton && waterReminderMessage) {

    waterReminderButton.addEventListener("click", function() {

        if (waterReminderInterval === null) {

            waterReminderMessage.textContent =
                "🐝 Water reminder is ON! I'll remind you every 60 minutes. 💧";

            waterReminderButton.textContent = "Stop Reminder";

            waterReminderInterval = setInterval(function() {

                waterReminderMessage.textContent =
                    "🐝 Time for a little water break! Take a sip if you feel like it. 💧";

            }, 60 * 60 * 1000);

        } else {

            clearInterval(waterReminderInterval);

            waterReminderInterval = null;

            waterReminderMessage.textContent =
                "Your reminder is currently turned off.";

            waterReminderButton.textContent =
                "Start Water Reminder";

        }

    });

}
