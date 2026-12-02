
import Usuario from "../usuario/UsuarioModel";
import UsuarioRepository from "./../usuario/UsuarioRepository";

export default class AuthService {

    private usuarioRepository: UsuarioRepository;

    constructor() {
        this.usuarioRepository = new UsuarioRepository();
    }

    cadastro(nome: string, email: string, senha: string): number {
        if (!nome || !email || !senha) {
            throw new Error("Preencha todos os campos!");
        }

        if(this.usuarioRepository.findByEmail(email)) {throw new Error ("Usuário com esse email já existente")}

        const usuario = new Usuario(0, nome, email, senha);

        return this.usuarioRepository.create(usuario);
    }

    login(email: string, senha:string): Usuario {
        
        let usuario: Usuario | undefined = this.usuarioRepository.findByEmail(email)

        if (!usuario) {
            throw new Error("Usuário não encontrado!");
        }

        if(usuario.getSenha() === senha) {
            return usuario 
        }

        throw new Error("Senha incorreta!");
    } 
}
