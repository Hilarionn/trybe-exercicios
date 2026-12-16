/*Percorra o array imprimindo todos os valores contidos nele com a função console.log().*/

const numbers = [5,9,3,19,70,8,100,2,35,27];
let posicao = 0;
for(let index = 0; index < numbers.length; index +=1){
console.log(numbers[posicao]);
posicao += 1;
}

/*Some todos os valores contidos no array e imprima o resultado.*/

    posicao = 0;
    let soma = 0;
for(let index = 0; index < numbers.length; index +=1){
    soma = soma + numbers[posicao]
    posicao += 1;
    console.log(soma);
}
console.log(`A soma total dos números do array é ${soma}`);

/*Calcule e imprima a média aritmética dos valores contidos no array. A média aritmética é o resultado da soma de todos os elementos dividido pelo número total de elementos.*/

let mediaAritimetica = soma / numbers.length;

console.log(`A média aritimética do array é ${mediaAritimetica}`);


/*Com base no código que acabou de gerar, referente ao cálculo da média aritmética, faça com que: caso o valor final seja maior que 20, imprima a mensagem “O valor da média aritmética é maior que 20”; e, caso não seja maior que 20, imprima a mensagem “O valor da média aritmética é menor ou igual a 20”.*/

if(mediaAritimetica > 20){
    console.log('O valor da média aritimética é maior que 20')
} else if(mediaAritimetica < 20){
    console.log('O valor da média aritimética é menor do que 20')
    
}

/*Utilizando for, descubra o maior valor contido no array e imprima-o.*/

let maiorNumero = 0;
let contagem = 0;
for(index = 0; index < numbers.length; index +=1){
    if(maiorNumero < numbers[contagem]){
        maiorNumero = numbers[contagem]
    };
        contagem +=1;
}

console.log(`O maior número do array é ${maiorNumero}`); /*De primeira!*/


/*Descubra quantos valores ímpares existem no array e imprima o resultado. Caso não exista nenhum, imprima a mensagem: “Nenhum valor ímpar encontrado”.*/
contagem = 0;
let contadorImpar = 0;

let gabarito = 0;
for(index = 0; index < numbers.length; index +=1){
gabarito = (numbers[contagem] % 2);

    if(gabarito != 0){
        contadorImpar +=1
    }
    contagem += 1;
}
console.log(`Existem ${contadorImpar} números ímpares no array!`);
