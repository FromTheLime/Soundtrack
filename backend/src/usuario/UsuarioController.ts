
import { Request, Response } from "express";
import UsuarioService from "./UsuarioService";
import Usuario from "./UsuarioModel";

export default class UsuarioController {

    private service: UsuarioService;

    constructor() {
        this.service = new UsuarioService();
    }

    create = (req: Request, res: Response): void => {
        try {
            const { nome, email, senha } = req.body;

            const id = this.service.create(nome, email, senha);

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

    findAll = (req: Request, res: Response): void => {
        try {
            const usuarios: Usuario[] = this.service.findAll();

            res.status(200).json(
                usuarios.map(usuario => ({
                    id: usuario.getId(),
                    nome: usuario.getNome(),
                    email: usuario.getEmail()
                }))
            );

        } catch (error) {
            res.status(500).json({
                message: "Erro ao buscar usuários."
            });
        }
    };

    findById = (req: Request, res: Response): void => {
        try {
            const id = Number(req.params.id);

            const usuario = this.service.findById(id);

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
    };

    update = (req: Request, res: Response): void => {
        try {
            const id = Number(req.params.id);
            const { nome, email, senha } = req.body;

            this.service.update(id, nome, email, senha);

            res.status(200).json({
                message: "Usuário atualizado com sucesso!"
            });

        } catch (error) {
            res.status(400).json({
                message: (error as Error).message
            });
        }
    };

    delete = (req: Request, res: Response): void => {
        try {
            const id = Number(req.params.id);

            this.service.delete(id);

            res.status(200).json({
                message: "Usuário excluído com sucesso!"
            });

        } catch (error) {
            res.status(404).json({
                message: (error as Error).message
            });
        }
    };
}
