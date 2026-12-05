import db from "../db/db";

export default class FavoritaRepository {

    add(usuarioId: number, musicaId: number): boolean {
        // OR IGNORE: favoritar duas vezes a mesma música não duplica (índice único no db.ts)
        const stmt = db.prepare(`
            INSERT OR IGNORE INTO usuarios_favoritas (usuario_id, musica_id)
            VALUES (?, ?)
        `);

        const resultado = stmt.run(usuarioId, musicaId);

        return resultado.changes > 0;
    }

    remove(usuarioId: number, musicaId: number): boolean {
        const stmt = db.prepare(`
            DELETE FROM usuarios_favoritas
            WHERE usuario_id = ? AND musica_id = ?
        `);

        const resultado = stmt.run(usuarioId, musicaId);

        return resultado.changes > 0;
    }

    findByUsuario(usuarioId: number): number[] {
        const stmt = db.prepare(`
            SELECT musica_id FROM usuarios_favoritas
            WHERE usuario_id = ?
            ORDER BY id DESC
        `);

        const resultados = stmt.all(usuarioId) as { musica_id: number }[];

        return resultados.map(row => row.musica_id);
    }
}
