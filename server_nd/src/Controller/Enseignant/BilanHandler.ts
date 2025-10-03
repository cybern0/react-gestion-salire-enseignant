import { IncomingMessage, ServerResponse } from "http";
import { Connection } from "../../Model/Connection/Connection";
import { Salaire } from "../../Model/Salaire/Salaire";

export async function handleBilan(req: IncomingMessage, res: ServerResponse) {
    try {
        const conn = new Connection();
        await conn.setConnection();
        const pdo = conn.getConnection();
        if (!pdo) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Erreur de connexion DB" }));
            return;
        }

        const minSalaire = await Salaire.getMin(pdo);
        const maxSalaire = await Salaire.getMax(pdo);
        const totalSalaire = await Salaire.getTotal(pdo);
        const enseignants = await Salaire.getAllWithNames(pdo);

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({
            minSalaire,
            maxSalaire,
            totalSalaire,
            enseignants
        }));
    } catch {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Erreur serveur" }));
    }
}