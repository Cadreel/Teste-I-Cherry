function criarContador(){
    let contadorInterno = 0; //Esta variavel fica "presa" no escopo da função retornada

    return function(){
        contadorInterno++; //Incrementa o contador interno
        console.log('Contador:', contadorInterno); //Exibe o valor atual do contador
    };
}

//Exemplo de uso
const contador = criarContador();
contador(); // Exibe: 1
contador(); // Exibe: 2
contador(); // Exibe: 3

//Pode ser criado outro contador independente
const outroContador = criarContador();
outroContador(); // Exibe: 1