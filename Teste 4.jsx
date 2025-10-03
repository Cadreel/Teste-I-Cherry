async function buscarDados(url) {
    try {
        //Faz a requisição e aguarda a resposta
        const response = await fetch(url);

        //Verifica se a requisção foi bem sucedida
        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }

        //Converte a resposta para JSON e a retorna
        const dados = await response.json();
        return dados;
    } catch (error) {
        //Captura e trata qualquer erro que ocorra no processo
        console.error('Erro ao buscar dados:', error);
        return null; //Retorna nulo ou lança o erro, dependendo do caso de uso
    }
}

//Exemplo de uso da função
const urlApi = 'https://api.github.com/users/google'; //API publica para teste
buscarDados(urlApi).then(dados => {
    if(dados){
        console.log('Dados recebidos:', dados);
    }
});