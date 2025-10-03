import { Connection as MySqlConnection } from 'mysql2/promise';

export class Salaire {
    private pdo: MySqlConnection;
    private numSal: number | null = null;

    constructor(pdo: MySqlConnection) {
        this.pdo = pdo;
    }

    setNum(numSal: number) {
        this.numSal = numSal;
    }

    getNum(): number | null {
        return this.numSal;
    }

    // Calcule et insère le salaire pour un enseignant donné
    async create(numEns: number): Promise<any> {
        const [rows] = await this.pdo.execute(
            'SELECT (nbHeures * tauxHoraire) AS salaire FROM enseignant WHERE numEns = ?',
            [numEns]
        );
        const salaire = Array.isArray(rows) && rows.length > 0 ? (rows[0] as any).salaire : null;
        if (salaire === null) throw new Error("Enseignant introuvable");

        const [result] = await this.pdo.execute(
            'INSERT INTO salaire (numSal, montant, numEns) VALUES (?, ?, ?)',
            [this.numSal, salaire, numEns]
        );
        return result;
    }

    async updateMontant(montant: number): Promise<any> {
        const [result] = await this.pdo.execute(
            'UPDATE salaire SET montant = ? WHERE numSal = ?',
            [montant, this.numSal]
        );
        return result;
    }

    async updateNumEns(numEns: number): Promise<any> {
        const [result] = await this.pdo.execute(
            'UPDATE enseignant SET numEns = ? WHERE numEns = ?',
            [numEns, this.numSal]
        );
        return result;
    }

    static async getMin(pdo: MySqlConnection): Promise<number | null> {
        const [rows] = await pdo.execute('SELECT MIN(montant) AS min FROM salaire');
        return Array.isArray(rows) && rows.length > 0 ? (rows[0] as any).min : null;
    }

    static async getMax(pdo: MySqlConnection): Promise<number | null> {
        const [rows] = await pdo.execute('SELECT MAX(montant) AS max FROM salaire');
        return Array.isArray(rows) && rows.length > 0 ? (rows[0] as any).max : null;
    }

    static async getTotal(pdo: MySqlConnection): Promise<number | null> {
        const [rows] = await pdo.execute('SELECT SUM(montant) AS total FROM salaire');
        return Array.isArray(rows) && rows.length > 0 ? (rows[0] as any).total : null;
    }

    static async getAllWithNames(pdo: MySqlConnection): Promise<{ nom: string, salaire: number }[]> {
        const [rows] = await pdo.execute(
            'SELECT e.nom, s.montant AS salaire FROM enseignant e JOIN salaire s ON e.numEns = s.numEns ORDER BY e.nom'
        );
        return Array.isArray(rows) ? rows as any : [];
    }
}