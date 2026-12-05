import { Request, Response } from "express";
import FavoritaService from "./FavoritaService";

export default class FavoritaController {

    private service: FavoritaService;

    constructor() {
        this.service = new FavoritaService();
    }

    add = (req: Request, res: Response): void => {
        try {
            const usuarioId = Number(req.body.usuarioId);
            const musicaId = Number(req.body.musicaId);

            this.service.add(usuarioId, musicaId);

            res.status(201).json({
                message: "Música favoritada com sucesso!"
            });

        } catch (error) {
            res.status(400).json({
                message: (error as Error).message
            });
        }
    };

    remove = (req: Request, res: Response): void => {
        try {
            const usuarioId = Number(req.params.usuarioId);
            const musicaId = Number(req.params.musicaId);

            this.service.remove(usuarioId, musicaId);

            res.status(200).json({
                message: "Música removida dos favoritos!"
            });

        } catch (error) {
            res.status(400).json({
                message: (error as Error).message
            });
        }
    };

    findByUsuario = (req: Request, res: Response): void => {
        try {
            const usuarioId = Number(req.params.usuarioId);

            // devolve só a lista de IDs das músicas (o front busca os detalhes no iTunes)
            res.status(200).json(this.service.findByUsuario(usuarioId));

        } catch (error) {
            res.status(404).json({
                message: (error as Error).message
            });
        }
    };
}
