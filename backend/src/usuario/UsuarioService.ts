
import Usuario from "./UsuarioModel";
import UsuarioRepository from "./UsuarioRepository";

export default class UsuarioService {

    private repository: UsuarioRepository;

    constructor() {
        this.repository = new UsuarioRepository();
    }

    create(nome: string, email: string, senha: string): number {
        if (!nome || !email || !senha) {
            throw new Error("Preencha todos os campos!");
        }

        const usuario = new Usuario(0, nome, email, senha);

        return this.repository.create(usuario);
    }

    findAll(): Usuario[] {
        return this.repository.findAll();
    }

    findById(id: number): Usuario {
        const usuario = this.repository.findById(id);

        if (!usuario) {
            throw new Error("Usuário não encontrado!");
        }

        return usuario;
    }

    findByEmail(email: string): Usuario {
        const usuario = this.repository.findByEmail(email);

        if (!usuario) {
            throw new Error("Usuário não encontrado!");
        }

        return usuario;
    }

    update(id: number, nome: string, email: string, senha: string): boolean {
        const usuarioExistente = this.findById(id);

        if (!nome || !email || !senha) {
            throw new Error("Preencha todos os campos!");
        }

        const usuario = new Usuario(id, nome, email, senha);

        return this.repository.update(usuario);
    }

    delete(id: number): boolean {
        this.findById(id);

        return this.repository.delete(id);
    }
}
