let listaDeAmigos = [];

function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Digite um nome válido!");
        return;
    }
    if (listaDeAmigos.includes(nome)) {
        alert("Este nome já foi adicionado!");
        return;
    }

    listaDeAmigos.push(nome);
    atualizarLista();

    input.value = "";
    input.focus();
}

function removerAmigo(indice) {
    listaDeAmigos.splice(indice, 1);
    atualizarLista();
}

function atualizarLista() {
    const listaElement = document.getElementById("listaAmigos");
    listaElement.innerHTML = "";

    listaDeAmigos.forEach((amigo, index) => {
        const li = document.createElement("li");
        li.classList.add("name-item");

        const span = document.createElement("span");
        span.textContent = amigo;
        span.classList.add("name-text");

        const botaoRemover = document.createElement("button");
        botaoRemover.textContent = "❌";
        botaoRemover.classList.add("remove-btn");
        botaoRemover.setAttribute("onclick", `removerAmigo(${index})`);

        li.appendChild(span);
        li.appendChild(botaoRemover);
        listaElement.appendChild(li);
    });
}

function sortearAmigo() {
    if (listaDeAmigos.length === 0) {
        alert("Adicione pelo menos um amigo para sortear!");
        return;
    }

    const indiceSorteado = Math.floor(Math.random() * listaDeAmigos.length);
    const amigoSorteado = listaDeAmigos[indiceSorteado];

    const resultadoElement = document.getElementById("resultado");
    resultadoElement.innerHTML = `<li>🎉 O amigo secreto é: <strong>${amigoSorteado}</strong></li>`;
}
