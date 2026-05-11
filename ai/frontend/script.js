async function login() {

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    const credenciais = btoa(`${usuario}:${senha}`);

    try {

        const resposta = await fetch(
            "http://localhost:3000/api/protegida",
            {
                method: "GET",

                headers: {
                    Authorization: `Basic ${credenciais}`
                }
            }
        );

        const dados = await resposta.json();

        if (resposta.ok) {

            localStorage.setItem(
                "mensagem",
                dados.mensagem
            );

            window.location.href = "area.html";

        } else {

            document.getElementById("mensagem").innerText =
                dados.erro;

        }

    } catch (erro) {

        document.getElementById("mensagem").innerText =
            "Erro ao conectar com o servidor";

    }
}