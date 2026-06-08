// Seleciona o formulário
const formulario = document.getElementById("formulario");

// Adiciona o evento de envio
formulario.addEventListener("submit", function(event) {

    // Impede o envio do formulário
    event.preventDefault();

    // Captura os valores dos campos
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    // Elemento que exibirá as mensagens
    const mensagem = document.getElementById("mensagem");

    // Limpa mensagens anteriores
    mensagem.textContent = "";
    mensagem.className = "";

    // Verifica se os campos estão vazios
    if (nome === "" || email === "") {
        mensagem.textContent = "Preencha todos os campos.";
        mensagem.classList.add("erro");
        return;
    }

    // Verifica se tem @
    if (!email.includes("@")) {
        mensagem.textContent = "Digite um e-mail válido.";
        mensagem.classList.add("erro");
        return;
    }

    // Exibe mensagem de sucesso
    mensagem.textContent = "Formulário enviado com sucesso!";
    mensagem.classList.add("sucesso");
});