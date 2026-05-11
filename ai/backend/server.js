const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

/*
HEADERS DE SEGURANÇA
*/
app.use(helmet());

/*
ROTA PÚBLICA
*/
app.get("/api/publica", (req, res) => {
    res.json({
        mensagem: "Área pública liberada"
    });
});

/*
ROTA PROTEGIDA
*/
app.get("/api/protegida", (req, res) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            erro: "Credenciais não enviadas"
        });
    }

    const base64 = authHeader.split(" ")[1];

    const decoded = Buffer.from(base64, "base64").toString("utf-8");

    const [usuario, senha] = decoded.split(":");

    if (usuario !== "admin" || senha !== "1234") {
        return res.status(401).json({
            erro: "Usuário ou senha inválidos"
        });
    }

    res.json({
        mensagem: "Bem-vindo à área protegida"
    });

});

/*
TRATAMENTO DE ERROS
*/
app.use((err, req, res, next) => {

    console.error(err.stack);

    res.status(500).json({
        erro: "Erro interno do servidor"
    });

});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});