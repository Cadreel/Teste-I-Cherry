const produtos = [
    { id: 1, nome: 'Camiseta', preco: 50 },
    { id: 2, nome: 'Calça', preco: 30 },
    { id: 3, nome: 'Tênis', preco: 20 },
];

function formatarProdutos(listaDeProdutos) {
    //Usa a função map para criar um novo array transformado
    const nomesMaiusculos = listaDeProdutos.map(produto => {
        return produto.nome.toUpperCase(); //Converte o nome do produto para maiusculo
    });

    return nomesMaiusculos;
}

//Exemplo de uso
const nomesFormatados = formatarProdutos(produtos);
console.log(nomesFormatados); // Exibe: ['CAMISETA', 'CALÇA', 'TÊNIS']