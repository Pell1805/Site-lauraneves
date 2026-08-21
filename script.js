const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const status = document.getElementById("mensagemStatus");

    if (nome === "" || email === "" || mensagem === "") {
        status.textContent = "Por favor, preencha todos os campos.";
        return;
    }

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {
        status.textContent = "Digite um e-mail válido.";
        return;
    }

    status.textContent = "Mensagem enviada com sucesso!";

    formulario.reset();
});