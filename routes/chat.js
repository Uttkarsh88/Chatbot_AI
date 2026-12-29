
const express = require("express");

const router = express.Router();

// Test endpoint
router.get("/health", (req, res) => {
    res.json({
        message: "Chat API is working!"
    });
});

// Receive chatbot messages
router.post("/chat", (req, res) => {

    const userMessage = req.body.message;

    if (!userMessage || !userMessage.trim()) {
        return res.status(400).json({
            error: "Message cannot be empty"
        });
    }

    // Temporary backend response
    const botResponse = `Your server received: ${userMessage}`;

    res.json({
        reply: botResponse
    });

});

module.exports = router;
