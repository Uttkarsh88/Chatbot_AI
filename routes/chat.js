
const express = require("express");
const router = express.Router();

router.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        // Check whether the message is empty
        if (typeof userMessage !== "string" || !userMessage.trim()) {
            return res.status(400).json({
                error: "Message cannot be empty"
            });
        }

        // Send the message to Ollama
        const response = await fetch("http://localhost:11434/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama3.2:1b",
                messages: [
                    {
                        role: "system",
                        content: "You are a helpful and friendly AI chatbot. Give clear and useful answers."
                    },
                    {
                        role: "user",
                        content: userMessage
                    }
                ],
                stream: false
            })
        });

        if (!response.ok) {
            throw new Error("Ollama API request failed");
        }

        const data = await response.json();

        // Send AI response back to frontend
        res.json({
            reply: data.message.content
        });

    } catch (error) {
        console.error("Chat Error:", error);

        res.status(500).json({
            error: "Unable to generate a response. Check whether Ollama is running."
        });
    }
});

module.exports = router;
