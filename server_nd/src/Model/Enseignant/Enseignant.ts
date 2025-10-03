import { Connection as MySqlConnection } from 'mysql2/promise';

export class Enseignant {
    private pdo: MySqlConnection;
    private numEns: string | null = null;

    constructor(pdo: MySqlConnection) {
        this.pdo = pdo;
    }

    setNum(numEns: string) {
        this.numEns = numEns;
    }

    getNum(): string | null {
        return this.numEns;
    }

    async readAll(): Promise<any[]> {
        const [rows] = await this.pdo.query(
            'SELECT A.*, B.montant AS salaire FROM enseignant A LEFT JOIN salaire B ON B.numEns = A.numEns ORDER BY A.numEns'
        );
        return Array.isArray(rows) ? rows : [];
    }

    async create(numEns: string, nom: string, nbHeures: number, tauxHoraire: number): Promise<any> {
        await this.pdo.execute(
            'INSERT INTO enseignant (numEns, nom, nbHeures, tauxHoraire) VALUES (?, ?, ?, ?)',
            [numEns, nom, nbHeures, tauxHoraire]
        );
        // Calcul et insertion du salaire
        const salaire = nbHeures * tauxHoraire;
        await this.pdo.execute(
            'INSERT INTO salaire (numSal, montant, numEns) VALUES (?, ?, ?)',
            [numEns, salaire, numEns]
        );
        return { message: "Insertion réussie" };
    }

    async update(numEns: string, nom: string, nbHeures: number, tauxHoraire: number): Promise<any> {
        await this.pdo.execute(
            'UPDATE enseignant SET nom = ?, nbHeures = ?, tauxHoraire = ? WHERE numEns = ?',
            [nom, nbHeures, tauxHoraire, numEns]
        );
        // Recalcule le salaire
        const salaire = nbHeures * tauxHoraire;
        await this.pdo.execute(
            'UPDATE salaire SET montant = ? WHERE numEns = ?',
            [salaire, numEns]
        );
        return { message: "Modification réussie" };
    }

    async delete(numEns: string): Promise<any> {
        await this.pdo.execute('DELETE FROM salaire WHERE numEns = ?', [numEns]);
        await this.pdo.execute('DELETE FROM enseignant WHERE numEns = ?', [numEns]);
        return { message: "Suppression réussie" };
    }
}