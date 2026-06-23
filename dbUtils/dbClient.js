const sqllite3 = require('sqlite3');
const { open } = require('sqlite');
require('dotenv').config();

class DatabaseClient
{
    constructor()
    {
        this.db = null;
        this.dbPath = process.env.DB_PATH || 'demo.db'
    }

    async connect()
    {
        if(!this.db)
        {
            this.db = await open
            ({
                filename: this.dbPath,
                driver: sqllite3.Database
            });
        }
        return this.db
    }

    async disconnect()
    {
        if (this.db)
        {
            await this.db.close();
            this.db = null;
        }
    }

    async setupTestTables()
    {
        await this.connect();
        await this.db.exec
        (
            `CREATE TABLE IF NOT EXISTS users
            (
            id INTEGER PRIMARY KEY,
            username TEXT NOT NULL
            );`
        );
    }

    async teardownTestTables()
    {
        await this.connect();
        await this.db.exec('DROP TABLE IF EXISTS users;');
        
    }

    // async clearTableData()
    // {
    //     await this.db.connect();
    //     await this.db.exec('DELETE FROM users;');
    // }

    async insertUser(id, username)
    {
        await this.connect();
        await this.db.run
        (
            'INSERT INTO users (id, username)  VALUES (?, ?)',
            [id, username]
        );
    }

    async getUserById(id)
    {
        await this.connect();
        return await this.db.get('SELECT * FROM users WHERE id = ?', [id]);
    }
}

module.exports = {DatabaseClient};