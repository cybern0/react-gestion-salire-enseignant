import { IncomingMessage, ServerResponse } from "http";
import { parse } from "url";
import { Connection } from "../../Model/Connection/Connection";
import { Enseignant } from "../../Model/Enseignant/Enseignant";

// GET /enseignants
export async function handleEnsList(req: IncomingMessage, res: ServerResponse) {
    try {
        const conn = new Connection();
        await conn.setConnection();
        const pdo = conn.getConnection();
        if (!pdo) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Erreur de connexion DB" }));
            return;
        }
        const enseignant = new Enseignant(pdo);
        const data = await enseignant.readAll();
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(data));
    } catch {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Erreur serveur" }));
    }
}

// PUT /enseignants/:numEns
export async function handleEnsUpdate(req: IncomingMessage, res: ServerResponse) {
    const urlParts = parse(req.url || "", true);
    const match = urlParts.pathname?.match(/^\/enseignants\/([^/]+)$/);
    if (!match) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Not found" }));
        return;
    }
    const numEns = match[1];
    let body = "";
    req.on("data", chunk => { body += chunk; });
    req.on("end", async () => {
        try {
            const { nom, nbHeures, tauxhoraire } = JSON.parse(body);
            const conn = new Connection();
            await conn.setConnection();
            const pdo = conn.getConnection();
            if (!pdo) {
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Erreur de connexion DB" }));
                return;
            }
            const enseignant = new Enseignant(pdo);
            await enseignant.update(numEns, nom, Number(nbHeures), Number(tauxhoraire));
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Modification réussie" }));
        } catch {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Modification échouée" }));
        }
    });
}

// DELETE /enseignants/:numEns
export async function handleEnsDelete(req: IncomingMessage, res: ServerResponse) {
    const urlParts = parse(req.url || "", true);
    const match = urlParts.pathname?.match(/^\/enseignants\/([^/]+)$/);
    if (!match) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Not found" }));
        return;
    }
    const numEns = match[1];
    try {
        const conn = new Connection();
        await conn.setConnection();
        const pdo = conn.getConnection();
        if (!pdo) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Erreur de connexion DB" }));
            return;
        }
        const enseignant = new Enseignant(pdo);
        await enseignant.delete(numEns);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Suppression réussie" }));
    } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Suppression échouée" }));
    }
}