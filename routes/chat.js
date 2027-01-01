
const express = require("express");
const router = express.Router();

router.post("/chat", async (req, res) => {
    try {
        const messages = req.body.messages;

        // Validate conversation history
        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({
                error: "Conversation history is empty."
            });
        }

        // Only allow user and assistant messages
        const validMessages = messages
            .filter(msg =>
                msg &&
                ["user", "assistant"].includes(msg.role) &&
                typeof msg.content === "string" &&
                msg.content.trim()
            )
            .slice(-10);

        if (validMessages.length === 0) {
            return res.status(400).json({
                error: "No valid messages received."
            });
        }
        console.time("Ollama response time"); // Start timing the Ollama API response

        //<<+++++++++++++++++++++++++++++++++  Send conversation history to Ollama  ++++++++++++++++++++++++++++++++++>>
        const response = await fetch(
            "http://localhost:11434/api/chat",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    model: "llama3.2:1b",

                    messages: [
                        {
                            role: "system",
                            content: "You are a helpful and friendly AI chatbot. Remember the conversation context and give clear, relevant answers."
                        },
                        ...validMessages
                    ],

                    stream: false
                })
            }
        );
        
        console.timeEnd("Ollama response time"); // End timing the Ollama API response
        

        if (!response.ok) {
            throw new Error("Ollama API request failed");
        }

        const data = await response.json();

        console.log("Input tokens:", data.prompt_eval_count);
        console.log("Output tokens:", data.eval_count);

        res.json({
            reply: data.message.content,
            inputTokens: data.prompt_eval_count,
            outputTokens: data.eval_count
        });

    } catch (error) {
        console.error("Chat Error:", error);

        res.status(500).json({
            error: "Unable to generate a response."
        });
    }
});

module.exports = router;
