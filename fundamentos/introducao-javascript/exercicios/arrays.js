const numbers = [5,9,3,19,70,8,100,2,35,27];

console.log('Percorra o Array imprimindo todos os valores contidos nele com a função console.log');

for (let index = 0; index < numbers.length; index += 1){
    console.log(numbers[index]);
};


console.log('Some todos os valores contidos no array e imprima o resultado.');

console.log("A soma dos números do array é:");

let soma = 0;

for(let index = 0; index < numbers.length; index ++){
    (soma = (soma + numbers[index]));
}
    console.log(soma);

console.log('Calcule e imprima a média aritmética dos valores contidos no array. A média aritmética é o resultado da soma de todos os elementos dividido pelo número total de elementos.')

let mediaAritimetica = (soma / numbers.length);
console.log(`A média aritimética do array é: ${mediaAritimetica}`);

console.log('Com base no código que acabou de gerar, referente ao cálculo da média aritmética, faça com que: caso o valor final seja maior que 20, imprima a mensagem “O valor da média aritmética é maior que 20”; e, caso não seja maior que 20, imprima a mensagem “O valor da média aritmética é menor ou igual a 20”.');

if (mediaAritimetica > 20){
    console.log('A média aritimética é maior do que 20!');
} else if (mediaAritimetica = 20){
    console.log('A média aritimética é igual a 20');
} else {
    console.log('A média aritimética é menor do que 20!');
};

console.log('Utilizando for, descubra o maior valor contido no array e imprima-o');

