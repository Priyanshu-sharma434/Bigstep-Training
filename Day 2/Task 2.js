const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.json({ message: "Home" });
});

app.get("/tasks/:id", (req, res) => {
    res.json({
        message: "Task received",
        id: req.params.id
    });
});

app.post("/tasks", (req, res) => {
    res.status(201).json({
        message: "Task created"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});