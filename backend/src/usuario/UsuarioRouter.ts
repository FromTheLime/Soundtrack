import { Router } from "express";
import UsuarioController from "./UsuarioController";

const router = Router();
const controller = new UsuarioController();

router.post("/create", controller.create);
router.get("/findAll", controller.findAll);
router.get("/find/:id", controller.findById);
router.put("/update/:id", controller.update);
router.delete("/delete/:id", controller.delete);

export default router;