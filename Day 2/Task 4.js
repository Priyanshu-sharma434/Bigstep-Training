const express = require("express");

const auth = require("./middleware/auth");
const validate = require("./middleware/validate");
const requestId = require("./middleware/request-id");

const app = express();

app.use(express.json());

// Global middleware
app.use(requestId);

let users = [
    { id: 1, name: "Priyanshu" },
    { id: 2, name: "Rahul" }
];

// GET - no auth
app.get("/users", (req, res) => {
    res.json({
        requestId: req.id,
        users
    });
});

// POST - validation
app.post("/users", validate, (req, res) => {
    const user = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(user);

    res.status(201).json(user);
});

// PUT - auth + validation
app.put("/users/:id", auth, validate, (req, res) => {
    const user = users.find(
        u => u.id === Number(req.params.id)
    );

    if (!user) {
        return res.status(404).json({
            error: "User not found"
        });
    }

    user.name = req.body.name;

    res.json(user);
});

// DELETE - auth only
app.delete("/users/:id", auth, (req, res) => {
    const index = users.findIndex(
        u => u.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            error: "User not found"
        });
    }

    users.splice(index, 1);

    res.status(204).end();
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});