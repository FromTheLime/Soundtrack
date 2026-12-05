import FavoritaRepository from "./FavoritaRepository";
import UsuarioRepository from "../usuario/UsuarioRepository";

export default class FavoritaService {

    private repository: FavoritaRepository;
    private usuarioRepository: UsuarioRepository;

    constructor() {
        this.repository = new FavoritaRepository();
        this.usuarioRepository = new UsuarioRepository();
    }

    add(usuarioId: number, musicaId: number): void {
        this.validar(usuarioId, musicaId);
        this.repository.add(usuarioId, musicaId);
    }

    remove(usuarioId: number, musicaId: number): void {
        this.validar(usuarioId, musicaId);
        this.repository.remove(usuarioId, musicaId);
    }

    findByUsuario(usuarioId: number): number[] {
        this.validarUsuario(usuarioId);
        return this.repository.findByUsuario(usuarioId);
    }

    private validar(usuarioId: number, musicaId: number): void {
        this.validarUsuario(usuarioId);

        if (!Number.isSafeInteger(musicaId) || musicaId <= 0) {
            throw new Error("Música inválida!");
        }
    }

    private validarUsuario(usuarioId: number): void {
        if (!Number.isInteger(usuarioId) || !this.usuarioRepository.findById(usuarioId)) {
            throw new Error("Usuário não encontrado!");
        }
    }
}
