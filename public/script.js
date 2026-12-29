
// Get HTML elements
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

// Function to display messages
function addMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", sender);

    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);

    // Automatically scroll to latest message
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Function to send message
function sendMessage() {

    const message = userInput.value.trim();

    // Prevent empty messages
    if (message === "") {
        return;
    }

    // Display user message
    addMessage(message, "user");

    // Clear input field
    userInput.value = "";

    // Temporary demo response
    setTimeout(() => {

    let response;

    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
        response = "Hello! How can I help you?";
    }
    else if (lowerMessage.includes("name")) {
        response = "I'm your personal chatbot!";
    }
    else if (lowerMessage.includes("javascript")) {
        response = "JavaScript is a programming language used to build interactive websites.";
    }
    else if (lowerMessage.includes("how are you")) {
        response = "I'm doing great! Thanks for asking.What about you?";
    }
    else {
        response = "Sorry can't answer :( ";
    }

    addMessage(response, "bot");

}, 500);
}

// Send button event
sendBtn.addEventListener("click", sendMessage);

// Send message using Enter key
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
