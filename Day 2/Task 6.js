const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const users = [
    { id: 1, name: "Priyanshu", active: true },
    { id: 2, name: "Rahul", active: false },
    { id: 3, name: "Aman", active: true },
    { id: 4, name: "Rohit", active: true },
    { id: 5, name: "Karan", active: false },
    { id: 6, name: "Ankit", active: true },
    { id: 7, name: "Vivek", active: false },
    { id: 8, name: "Arjun", active: true },
    { id: 9, name: "Varun", active: true },
    { id: 10, name: "Mohit", active: false },
    { id: 11, name: "Sahil", active: true },
    { id: 12, name: "Dev", active: true }
];

app.get("/users", (req, res) => {
    let result = [...users];

    // Filtering
    if (req.query.active !== undefined) {
        const active = req.query.active === "true";

        result = result.filter(user => user.active === active);
    }

    // Pagination
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const start = (page - 1) * limit;
    const end = start + limit;

    const data = result.slice(start, end);

    res.json({
        data,
        page,
        limit,
        total: result.length
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});