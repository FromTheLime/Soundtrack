import express from "express";
import db from "./db/db";
import UsuarioRouter from "./usuario/UsuarioRouter"
import AuthRouter from "./auth/AuthRouter"
import favoritaRouter from "./favorita/FavoritaRouter"
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: "http://localhost:4200" }));

// Rotas
app.use("/usuarios", UsuarioRouter);
app.use("/auth", AuthRouter)
app.use("/favorita", favoritaRouter)

app.get("/", (req, res) => {
    res.json({
        message: "API funcionando!"
    });
});


app.listen(PORT, () => {
    console.log("Banco de dados inicializado!");
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

export default app;