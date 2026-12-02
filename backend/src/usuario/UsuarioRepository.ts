
import db from "../db/db";
import Usuario from "./UsuarioModel";

export default class UsuarioRepository {

    create(usuario: Usuario): number {
        const stmt = db.prepare(`
            INSERT INTO usuarios (nome, email, senha)
            VALUES (?, ?, ?)
        `);

        const resultado = stmt.run(
            usuario.getNome(),
            usuario.getEmail(),
            usuario.getSenha()
        );

        return Number(resultado.lastInsertRowid);
    }

    findAll(): Usuario[] {
        const stmt = db.prepare("SELECT * FROM usuarios");

        const resultados = stmt.all() as any[];

        return resultados.map(row => new Usuario(
            row.id,
            row.nome,
            row.email,
            row.senha,
        ));
    }

    findById(id: number): Usuario | undefined {
        const stmt = db.prepare(
            "SELECT * FROM usuarios WHERE id = ?"
        );

        const row = stmt.get(id) as any;

        if (!row) return undefined;

        return new Usuario(
            row.id,
            row.nome,
            row.email,
            row.senha,
        );
    }

    findByEmail(email: string): Usuario | undefined {
        const stmt = db.prepare(
            "SELECT * FROM usuarios WHERE email = ?"
        );

        const row = stmt.get(email) as any;

        if (!row) return undefined;

        return new Usuario(
            row.id,
            row.nome,
            row.email,
            row.senha,
        );
    }

    update(usuario: Usuario): boolean {
        const stmt = db.prepare(`
            UPDATE usuarios
            SET nome = ?, email = ?, senha = ?
            WHERE id = ?
        `);

        const resultado = stmt.run(
            usuario.getNome(),
            usuario.getEmail(),
            usuario.getSenha(),
            usuario.getId()
        );

        return resultado.changes > 0;
    }

    delete(id: number): boolean {
        const stmt = db.prepare(
            "DELETE FROM usuarios WHERE id = ?"
        );

        const resultado = stmt.run(id);

        return resultado.changes > 0;
    }
}
