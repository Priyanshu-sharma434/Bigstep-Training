const http = require("http");

const server = http.createServer((req, res) => {
    if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Home" }));
    }

    else if (req.method === "GET" && req.url === "/tasks") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify([
            { id: 1, title: "Learn Node" },
            { id: 2, title: "Learn Express" }
        ]));
    }

    else if (req.method === "POST" && req.url === "/tasks") {
        let body = "";

        // Read request body as a stream
        req.on("data", chunk => {
            body += chunk.toString();
        });

        // When complete body is received
        req.on("end", () => {
            const data = JSON.parse(body);

            res.writeHead(201, { "Content-Type": "application/json" });
            res.end(JSON.stringify({
                message: "Task created",
                task: data
            }));
        });
    }

    else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Not Found" }));
    }
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});