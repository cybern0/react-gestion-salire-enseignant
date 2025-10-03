import { IncomingMessage, ServerResponse } from "http";
import { Connection } from "../../Model/Connection/Connection";
import { Enseignant } from "../../Model/Enseignant/Enseignant";

export async function handleEnsCreate(req: IncomingMessage, res: ServerResponse) {
    let body = "";
    req.on("data", chunk => { body += chunk; });
    req.on("end", async () => {
        try {
            const { numEns, nom, nbHeures, tauxhoraire } = JSON.parse(body);
            const conn = new Connection();
            await conn.setConnection();
            const pdo = conn.getConnection();
            if (!pdo) {
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Erreur de connexion DB" }));
                return;
            }
            const enseignant = new Enseignant(pdo);
            await enseignant.create(numEns, nom, Number(nbHeures), Number(tauxhoraire));
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Insertion réussie" }));
        } catch {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Insertion échouée" }));
        }
    });
}