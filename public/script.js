
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

// Function to display messages in the chatbox

function addMessage(message, sender) {
    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", sender);

    if (sender === "bot") {
        // Convert Markdown into HTML
        const html = marked.parse(message);

        // Sanitize HTML before displaying it
        messageDiv.innerHTML = DOMPurify.sanitize(html);
    } else {
        // Keep user messages as plain text
        messageDiv.textContent = message;
    }

    chatBox.appendChild(messageDiv);

    // Scroll to the latest message
    chatBox.scrollTop = chatBox.scrollHeight;
}


// Function to send messages to the backend
async function sendMessage() {

    const message = userInput.value.trim();

    // Don't send empty messages
    if (message === "") return;

    // Display user's message
    addMessage(message, "user");

    // Clear input field
    userInput.value = "";

    // Prevent multiple requests while waiting
    sendBtn.disabled = true;

    try {

        // Send request to Express backend
        const response = await fetch("/api/chat", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        // Check for errors
        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        // Display AI response
        addMessage(data.reply, "bot");

    } catch (error) {

        console.error("Error:", error);

        addMessage(
            "Sorry, I couldn't generate a response. Please try again.",
            "bot"
        );

    } finally {

        // Enable button again
        sendBtn.disabled = false;

        userInput.focus();
    }
}

// Send message when button is clicked
sendBtn.addEventListener("click", sendMessage);

// Send message when Enter is pressed
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
