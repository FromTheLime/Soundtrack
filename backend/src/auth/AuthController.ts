
import { Request, Response } from "express";
import UsuarioService from "../usuario/UsuarioService";
import Usuario from "./../usuario/UsuarioModel";
import AuthService from "./AuthService";

export default class AuthController {

    private authService: AuthService;
    private usuarioService: UsuarioService; 

    constructor() {
        this.authService = new AuthService();
        this.usuarioService = new UsuarioService()
    }

    cadastro = (req: Request, res: Response): void => {
        try {
            const { nome, email, senha } = req.body;

            const id = this.authService.cadastro(nome, email, senha);

            res.status(201).json({
                message: "Usuário cadastrado com sucesso!",
                id
            });

        } catch (error) {
            res.status(400).json({
                message: (error as Error).message
            });
        }
    };

    login = (req: Request, res: Response): void => {
        try {
            const { email, senha } = req.body;

            const usuario = this.authService.login(email, senha);

            res.status(200).json({
                id: usuario.getId(),
                nome: usuario.getNome(),
                email: usuario.getEmail()
            });

        } catch (error) {
            res.status(404).json({
                message: (error as Error).message
            });
        }
    }
}
