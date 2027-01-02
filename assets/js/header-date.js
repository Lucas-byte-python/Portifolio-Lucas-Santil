function atualizarData() {
    const agora = new Date();
    const elemento = document.getElementById("dataAtual");

    if (!elemento) return;

    elemento.textContent = agora.toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

atualizarData();