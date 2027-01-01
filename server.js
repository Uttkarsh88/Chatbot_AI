const express = require("express");

const app = express();

const PORT = 3000;

const path = require("path");
app.use(express.json());

// Serve frontend files
app.use(express.static("public")); // Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, "public")));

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