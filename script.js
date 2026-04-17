const projetos = [
    {
        nome: "Projeto de Apresentação",
        descricao: "Site desenvolvido com HTML, CSS e JavaScript como meu primeiro projeto."
    },
    {
        nome: "Projetos em Andamento",
        descricao: "Novos projetos serão adicionados conforme avanço nos estudos."
    }
];

const container = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
        <h3>${projeto.nome}</h3>
        <p>${projeto.descricao}</p>
    `;

    container.appendChild(div);
});