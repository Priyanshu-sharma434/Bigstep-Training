const express = require("express");
const {
    AppError,
    errorHandler
} = require("./handler/error.handler");

const app = express();

app.use(express.json());

let users = [
    { id: 1, name: "Priyanshu" },
    { id: 2, name: "Rahul" }
];

// GET all
app.get("/users", (req, res) => {
    res.json(users);
});

// GET one
app.get("/users/:id", (req, res) => {
    const user = users.find(
        u => u.id === Number(req.params.id)
    );

    if (!user) {
        throw new AppError("User not found", 404);
    }

    res.json(user);
});

// CREATE
app.post("/users", (req, res) => {
    if (!req.body.name || req.body.name.trim() === "") {
        throw new AppError("Name is required", 400);
    }

    const user = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(user);

    res.status(201).json(user);
});

// UPDATE
app.put("/users/:id", (req, res) => {
    const user = users.find(
        u => u.id === Number(req.params.id)
    );

    if (!user) {
        throw new AppError("User not found", 404);
    }

    if (!req.body.name || req.body.name.trim() === "") {
        throw new AppError("Name is required", 400);
    }

    user.name = req.body.name;

    res.json(user);
});

// DELETE
app.delete("/users/:id", (req, res) => {
    const index = users.findIndex(
        u => u.id === Number(req.params.id)
    );

    if (index === -1) {
        throw new AppError("User not found", 404);
    }

    users.splice(index, 1);

    res.status(204).end();
});

// 404 fallthrough
app.use((req, res, next) => {
    next(new AppError("Route not found", 404));
});

// Central error handler - MUST be last
app.use(errorHandler);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});