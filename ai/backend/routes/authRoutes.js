const express = require("express");

const autenticar = require("../middleware/authMiddleware");

const router = express.Router();

/*
ÁREA PÚBLICA
*/
router.get("/publica", (req, res) => {

    res.json({
        mensagem: "Área pública liberada"
    });

});

/*
ÁREA PROTEGIDA
*/
router.get("/protegida", autenticar, (req, res) => {

    res.json({
        mensagem: "Bem-vindo à área protegida"
    });

});

module.exports = router;