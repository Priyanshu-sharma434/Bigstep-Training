const express = require("express");

const router = express.Router();

let users = [
    { id: 1, name: "Priyanshu" },
    { id: 2, name: "Rahul" }
];

// GET all users
router.get("/", (req, res) => {
    res.json(users);
});

// GET one user
router.get("/:id", (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
});

// CREATE user
router.post("/", (req, res) => {
    const user = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(user);

    res.status(201).json(user);
});

// UPDATE user
router.put("/:id", (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    user.name = req.body.name;

    res.json(user);
});

// DELETE user
router.delete("/:id", (req, res) => {
    const index = users.findIndex(u => u.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    users.splice(index, 1);

    res.status(204).end();
});

module.exports = router;