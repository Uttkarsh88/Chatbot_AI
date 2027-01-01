
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const newChatBtn = document.getElementById("new-chat-btn");
const themeToggle = document.getElementById("theme-toggle");
const conversationList = document.getElementById("conversation-list");

let conversations = []; // This array will store all conversations, allowing users to switch between them.
let currentConversationId = null; // This variable will track the ID of the current conversation, enabling users to switch between different conversations.
let conversationHistory = []; // This array will store the messages exchanged during the current conversation.

// Save all conversations to localStorage
function saveConversations() {
    localStorage.setItem(
        "conversations",
        JSON.stringify(conversations)
    );
    renderConversationList(); // Update the conversation list in the sidebar after saving
}

// Load conversations from localStorage
function loadConversations() {

    const savedConversations = localStorage.getItem("conversations");

    if (savedConversations) {
        conversations = JSON.parse(savedConversations);
    }

    renderConversationList();
}

// Display saved conversations in the sidebar
function renderConversationList() {

    // Clear existing conversation list
    conversationList.innerHTML = "";

    // Display each saved conversation
    conversations.forEach((chat) => {

        const chatItem = document.createElement("div");

        chatItem.classList.add("history-item");

        chatItem.textContent = chat.title;

        conversationList.appendChild(chatItem);

    });
}

// Create a new conversation
function createNewConversation() {

    const newConversation = {
        id: Date.now(),
        title: "New Chat",
        messages: [],
        createdAt: Date.now()
    };

    conversations.push(newConversation);

    currentConversationId = newConversation.id;

    conversationHistory = []; //adds the new conversation to the array

    saveConversations(); //saves everything in localStorage
}

//<<---------------------------- Function to display messages in the chatbox------------------------------------>>
function addMessage(message, sender) {
    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", sender);

    if (sender === "bot" && window.marked && window.DOMPurify) { // Check if marked and DOMPurify are loaded
        // Convert Markdown into HTML
        const html = marked.parse(message);

        // Sanitize HTML before displaying it
        messageDiv.innerHTML = DOMPurify.sanitize(html);

        // Add copy buttons to code blocks
            addCopyButtons(messageDiv);

    } else {
        // Keep user messages as plain text
        messageDiv.textContent = message;
    }

    chatBox.appendChild(messageDiv);

    // Scroll to the latest message
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Add Copy buttons to code blocks
function addCopyButtons(messageDiv) {

    const codeBlocks = messageDiv.querySelectorAll("pre");

    codeBlocks.forEach((pre) => {

        const copyBtn = document.createElement("button");

        copyBtn.textContent = "Copy";
        copyBtn.classList.add("copy-code-btn");
        copyBtn.type = "button";

        copyBtn.addEventListener("click", async () => {

            const code = pre.querySelector("code");
            const codeText = code ? code.textContent : pre.textContent;

            try {
                await navigator.clipboard.writeText(codeText);

                copyBtn.textContent = "Copied!";

                setTimeout(() => {
                    copyBtn.textContent = "Copy";
                }, 2000);

            } catch (error) {
                console.error("Copy failed:", error);
                copyBtn.textContent = "Failed!";
            }

        });

        pre.appendChild(copyBtn);

    });
}


//<<------------------------- add and shows typing indicator(creates three animated dots)------------------------>>
function showTypingIndicator() {
    const indicator = document.createElement("div");

    indicator.classList.add("typing-indicator");
    indicator.id = "typing-indicator";

    indicator.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;

    chatBox.appendChild(indicator);
    chatBox.scrollTop = chatBox.scrollHeight;
}


//<<------------------------- removes typing indicators when the AI finishes responding-------------------------->>
function removeTypingIndicator() {
    const indicator = document.getElementById("typing-indicator");

    if (indicator) {
        indicator.remove();
    }
}



//<<---------------------------- Function to send messages to the backend----------------------------------------->>
async function sendMessage() {
    const message = userInput.value.trim();

    if (message === "" || sendBtn.disabled) return; //enter key or send button is disabled, do nothing

    // Create a conversation if one doesn't exist
    if (currentConversationId === null) {
        createNewConversation();
    }

    // Display user's message
    addMessage(message, "user");

    // Save user's message in memory
    conversationHistory.push({
        role: "user",
        content: message
    });

    // Find the current conversation
    const currentConversation = conversations.find(
        chat => chat.id === currentConversationId
    );

    // Save user's message in the conversation
    currentConversation.messages.push({
        role: "user",
        content: message
    });

    // Set conversation title using the first message
    if (currentConversation.messages.length === 1) {
        currentConversation.title = message.substring(0, 30);
    }

    // Save everything
    saveConversations();

    userInput.value = "";
    sendBtn.disabled = true;

    try {
        showTypingIndicator(); //shows typing animated indicator dots...

        const response = await fetch("/api/chat", {
            method: "POST",
            messages: conversationHistory.slice(-9),
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                messages: conversationHistory
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed");
        }

        // Display AI response
        addMessage(data.reply, "bot");

        // Save AI response in conversation history
        conversationHistory.push({
            role: "assistant",
            content: data.reply
        });
        // Save updated conversations
        saveConversations();

    } catch (error) {
        console.error("Error:", error);

        // Remove failed user message from conversation history
        conversationHistory.pop();

        // Find the current conversation
        const currentConversation = conversations.find(
        chat => chat.id === currentConversationId
        );

        // Remove the failed user message from saved history
        if (currentConversation) {
        currentConversation.messages.pop();
        saveConversations();
        }

        addMessage(
        "Sorry, something went wrong. Please try again.",
        "bot"
        );
    }finally {
        removeTypingIndicator(); //removes typing animated dots ...
        sendBtn.disabled = false;
        userInput.focus();
    }
}

//<<---------------------------- Function to start new chat------------------------------------------------------->>
function startNewChat() {
    // Clear conversation memory
    conversationHistory = [];

    // Clear messages from the screen
    chatBox.innerHTML = "";

    // Clear input field
    userInput.value = "";

    // Display welcome message
    addMessage("Hello! How can I help you today?", "bot");
}

//<<---------------------------- Function to change or toggle theme----------------------------------------------->>
function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}


themeToggle.addEventListener("click", toggleTheme);

newChatBtn.addEventListener("click", startNewChat);

// Send message when button is clicked
sendBtn.addEventListener("click", sendMessage);

// Send message when Enter is pressed
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});


loadConversations();

console.log(conversations);
console.log(currentConversationId);
