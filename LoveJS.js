function mostrarMensagem() {
    const mensagem = document.getElementById("mensagem");
    const kitty = document.getElementById("kitty");

    mensagem.classList.remove("hidden");
    kitty.classList.remove("hidden");

    criarCoracoes();
}

function criarCoracoes() {
    for (let i = 0; i < 12; i++) {
        let coracao = document.createElement("div");
        coracao.innerHTML = "💖";
        coracao.style.position = "fixed";
        coracao.style.left = Math.random() * 100 + "vw";
        coracao.style.top = "100vh";
        coracao.style.fontSize = "24px";
        coracao.style.animation = "subir 3s linear forwards";

        document.body.appendChild(coracao);

        setTimeout(() => {
            coracao.remove();
        }, 3000);
    }
}