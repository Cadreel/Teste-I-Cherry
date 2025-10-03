const url = "https://www.exemplo.com/produto?id=123&ref=afiliado";

//Cria um objeto URL para facilitar a manipulação
const urlObj = new URL(url);

//Extrai os parametros da URL
const params = new URLSearchParams(urlObj.search);

//Obtem o valor do parametro especifico "id"
const idProduto = params.get('id');

console.log('ID do Produto:', idProduto);