const usuarios = [
    {
        usuario: "admin",
        senha: "1234"
    }
];

function autenticar(req, res, next) {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            erro: "Credenciais não enviadas"
        });
    }

    /*
    BASIC AUTH
    */
    const base64 = authHeader.split(" ")[1];

    const decoded = Buffer.from(base64, "base64").toString("utf-8");

    const [usuario, senha] = decoded.split(":");

    const usuarioValido = usuarios.find(
        u => u.usuario === usuario && u.senha === senha
    );

    if (!usuarioValido) {
        return res.status(401).json({
            erro: "Usuário ou senha inválidos"
        });
    }

    next();
}

module.exports = autenticar;