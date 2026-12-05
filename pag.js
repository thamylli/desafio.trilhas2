
const formulario = document.getElementById("formulario");

function obterContainer(campo) {
    if (campo.id === "aceito-termos") {
        return campo.closest(".informacao_termos");
    }
    return campo.parentElement;
}

function mostrarErro(campo, mensagem) {
    campo.classList.add("campo-invalido");
    const container = obterContainer(campo);
    let erro = container.querySelector(".mensagem-erro");
    if (!erro) {
        erro = document.createElement("span");
        erro.classList.add("mensagem-erro");
        container.appendChild(erro);
    }
    erro.textContent = mensagem;
}

function limparErro(campo) {
    campo.classList.remove("campo-invalido");

    const container = obterContainer(campo);
    const erro = container.querySelector(".mensagem-erro");

    if (erro) {
        erro.remove();
    }
}

function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, "");
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        return false;
    }
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += Number(cpf[i]) * (10 - i);
    }
    let resto = (soma * 10) % 11;
    if (resto === 10) resto = 0;
    if (resto !== Number(cpf[9])) {
        return false;
    }

    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += Number(cpf[i]) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10) resto = 0;
    return resto === Number(cpf[10]);
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    let formularioValido = true;
    const nome = document.getElementById("nome");
    const nascimento = document.getElementById("nascimento");
    const cpf = document.getElementById("cpf");
    const email = document.getElementById("email");
    const telefone = document.getElementById("telefone");
    const termos = document.getElementById("aceito-termos");
    limparErro(nome);
    if (nome.value.trim() === "") {
        mostrarErro(nome, "Informe seu nome completo.");
        formularioValido = false;
    }
    limparErro(nascimento);
    if (nascimento.value === "") {
        mostrarErro(nascimento, "Informe sua data de nascimento.");
        formularioValido = false;
    } else {
        const data = new Date(nascimento.value + "T00:00:00");
        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);
        if (isNaN(data.getTime())) {
            mostrarErro(nascimento, "Informe uma data válida.");
            formularioValido = false;
        } else if (data > hoje) {
            mostrarErro(nascimento, "A data de nascimento não pode ser futura.");
            formularioValido = false;
        }
    }
    limparErro(cpf);

    if (!/^[\d.\-\s]+$/.test(cpf.value) || !validarCPF(cpf.value)) {
        mostrarErro(cpf, "Informe um CPF válido.");
        formularioValido = false;
    }
    limparErro(email);

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email.value.trim())) {
        mostrarErro(email, "Informe um e-mail válido.");
        formularioValido = false;
    }

    limparErro(telefone);
    const numeroTelefone = telefone.value.replace(/\D/g, "");
    if (
        /[a-zA-Z]/.test(telefone.value) ||
        ![10, 11].includes(numeroTelefone.length)
    ) {
        mostrarErro(telefone, "Insira um número de telefone válido com DDD.");
        formularioValido = false;
    }

    limparErro(termos);
    if (!termos.checked) {
        mostrarErro(termos, "Você precisa aceitar os termos para continuar.");
        formularioValido = false;
    }

    if (formularioValido) {

        alert("Inscrição realizada com sucesso!");

        formulario.reset();
    }

});

formulario.addEventListener("reset", function() {
    formulario.querySelectorAll(".campo-invalido").forEach(campo => {
        campo.classList.remove("campo-invalido");
    });
    formulario.querySelectorAll(".mensagem-erro").forEach(erro => {
        erro.remove();
    });

});
