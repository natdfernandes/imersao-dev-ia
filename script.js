let cardContainer = document.querySelector(".card-container");
let dados = [];

// Adiciona um seletor para o campo de busca que você deve ter no seu HTML.
let campoBusca = document.querySelector("#campoBusca");

// Adiciona um event listener que chama a função de busca a cada tecla digitada.
campoBusca.addEventListener("input", () => {
    const termoBusca = campoBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(dadosFiltrados);
});

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function renderizarCards(dados) {
    // Limpa o container de cards antes de renderizar os novos
    cardContainer.innerHTML = "";

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.data_criacao}</p>
            <p>${dado.descricao}</p>   
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;

        cardContainer.appendChild(article);
    }
}