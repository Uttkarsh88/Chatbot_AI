const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

// Serve frontend files
app.use(express.static("public"));

const chatRoutes = require("./routes/chat");

app.use("/api", chatRoutes);

app.get("/api/health", (req, res) => {
    res.json({
        status: "Server is running!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
}); 