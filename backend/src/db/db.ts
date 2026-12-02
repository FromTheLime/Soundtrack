import Database from "better-sqlite3";
import path from "path";

const caminho = path.resolve(process.cwd(), "database.db");

console.log("Criando banco em:", caminho);

const db = new Database(caminho);
db.pragma("foreign_keys = ON");

db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        senha TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS usuarios_favoritas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER NOT NULL,
        musica_id INTEGER NOT NULL,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
    );
`);

console.log("Banco e tabelas inicializados!");

export default db;