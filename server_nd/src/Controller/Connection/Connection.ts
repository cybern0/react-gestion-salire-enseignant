import { Connection } from '../../Model/Connection/Connection';

const conn = new Connection();

async function initializeConnection() {
    await conn.setConnection();
    const connection = conn.getConnection();
    // Vous pouvez maintenant utiliser `connection` pour vos requêtes SQL
}

initializeConnection().catch(console.error);