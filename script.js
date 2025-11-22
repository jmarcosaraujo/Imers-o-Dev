// Seleciona os elementos do DOM com os quais vamos interagir.
const cardContainer = document.querySelector("section"); // Onde os cards serão exibidos.
const searchInput = document.querySelector("input[type='text']"); // O campo de busca.
let dados = [];

// Função para carregar os dados do JSON. É chamada assim que o script é carregado.
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados); // Exibe todos os cards inicialmente.
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
        cardContainer.innerHTML = "<p>Não foi possível carregar os dados. Tente novamente mais tarde.</p>";
    }
}

// Função chamada pelo botão "Buscar".
function iniciarBusca() {
    const termoBusca = searchInput.value.toLowerCase(); // Pega o valor do input em minúsculas.

    // Filtra os dados com base no termo de busca.
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descrição.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados); // Renderiza apenas os cards que correspondem à busca.
}

function renderizarCards(cardsParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa o contêiner antes de adicionar novos cards.

    for (const dado of cardsParaRenderizar) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p><strong>Ano:</strong> ${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Carrega os dados iniciais quando a página é carregada.
carregarDados();
