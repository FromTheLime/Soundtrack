import express from "express";
import db from "./db/db";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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