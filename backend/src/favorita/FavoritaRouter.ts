import { Router } from "express";
import FavoritaController from "./FavoritaController";

const router = Router();
const controller = new FavoritaController();

router.post("/add", controller.add);
router.delete("/remove/:usuarioId/:musicaId", controller.remove);
router.get("/find/:usuarioId", controller.findByUsuario);

export default router;
