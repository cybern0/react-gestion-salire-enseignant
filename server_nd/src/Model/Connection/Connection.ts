import mysql, { Connection as MySqlConnection } from 'mysql2/promise';

export class Connection {
    private connection: MySqlConnection | null = null;

    async setConnection(): Promise<void> {
        const dbName = 'salaire_ens';
        const userName = 'root';
        const password = '';
        this.connection = await mysql.createConnection({
            host: 'localhost',
            user: userName,
            password: password,
            database: dbName,
        });
    }

    getConnection(): MySqlConnection | null {
        return this.connection;
    }

    async closeConnection(): Promise<void> {
        if (this.connection) {
            await this.connection.end();
            this.connection = null;
        }
    }
}