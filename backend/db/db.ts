import { DatabaseSync } from "node:sqlite";
import path from "path";

const caminho = path.resolve(process.cwd(), "database.db");

console.log("Criando banco em:", caminho);

// node:sqlite já vem dentro do Node (22.13+), então não precisa instalar nem compilar nada.
const db = new DatabaseSync(caminho);
db.exec("PRAGMA foreign_keys = ON;");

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

    CREATE UNIQUE INDEX IF NOT EXISTS idx_favorita_unica
        ON usuarios_favoritas (usuario_id, musica_id);
`);

console.log("Banco e tabelas inicializados!");

export default db;
