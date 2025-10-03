import http, { IncomingMessage, ServerResponse } from "http";
import { parse } from "url";
import { handleEnsList, handleEnsUpdate, handleEnsDelete } from "./Controller/Enseignant/EnsListHandler";
import { handleEnsCreate } from "./Controller/Enseignant/EnsCreate";
import { handleBilan } from "./Controller/Enseignant/BilanHandler";

const hostname: string = "127.0.0.1";
const port: number = 3000;

const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
    // Enable CORS for all routes
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    // Handle preflight
    if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }

    const urlParts = parse(req.url || "", true);

    // Route: GET /enseignants
    if (req.method === "GET" && urlParts.pathname === "/enseignants") {
        handleEnsList(req, res);
        return;
    }

    // Route: POST /enseignants
    if (req.method === "POST" && urlParts.pathname === "/enseignants") {
        handleEnsCreate(req, res);
        return;
    }

    // Route: PUT /enseignants/:numEns
    if (req.method === "PUT" && /^\/enseignants\/[^/]+$/.test(urlParts.pathname || "")) {
        handleEnsUpdate(req, res);
        return;
    }

    // Route: DELETE /enseignants/:numEns
    if (req.method === "DELETE" && /^\/enseignants\/[^/]+$/.test(urlParts.pathname || "")) {
        handleEnsDelete(req, res);
        return;
    }

    // Route: GET /bilan
    if (req.method === "GET" && urlParts.pathname === "/bilan") {
        handleBilan(req, res);
        return;
    }

    // 404 Not Found
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Not found" }));
});

server.listen(port, hostname, () => {
    console.log(`Serveur démarré sur http://${hostname}:${port}/`);
});