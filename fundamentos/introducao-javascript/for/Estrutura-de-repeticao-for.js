const laps = 68;

for (let index = 1; index <= laps; index += 1){
    console.log(`Volta ${index} completada!`);
}
console.log('Acabou a corrida!');


// Let index = 1 --> Inicialização

// Index <= laps --> Verificação

// Index += 1 --> Atualização

console.log('Exemplo prático, somando todos os elementos de um array:');

const numbers = [2, 19, 23, 4, 8, 10];

// Variável complementar que irá acumular os valores somados
let sum = 0;

// Loop for, que irá iterar da posição 0 até o último elemento do array
// A variável sum sempre irá receber o valor atual dela + o número do array

for (let index = 0; index < numbers.length; index +=1){
    sum += numbers[index];
}

console.log(sum);
// Com o comando break é possível encerrar o loop for quando assim desejar.