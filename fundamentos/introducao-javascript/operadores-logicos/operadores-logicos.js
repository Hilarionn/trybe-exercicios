let carrot = true;
let milk = true;
let rice = true;
let bean = true;

let listaDeCompras = carrot && milk && rice && bean;

console.log(listaDeCompras); 'O resultado será true, pois cenouras && leite --> true | True && arroz --> true | true && feijão --> True'


/////////////////



const currentHour = 23;
let message = '';

if (currentHour >= 22) {
  message = 'Não deveríamos comer nada, é hora de dormir';
} else if (currentHour >= 18 && currentHour < 22) {
  message = 'Rango da noite, vamos jantar :D';
} else if (currentHour >= 14 && currentHour < 18) {
  message = 'Vamos fazer um bolo pro café da tarde?';
} else if (currentHour >= 11 && currentHour < 14) {
  message = 'Hora do almoço!!!';
} else if (currentHour >= 4 && currentHour < 11) {
  message = 'Hmmm, cheiro de café recém-passado';
}

console.log(message);


////////////



/*

Na língua falada, nós temos a ferramenta de falar duas vezes a palavra OU que é quando queremos deixar nítido que as duas opções não podem ser verdadeiras, e também as duas opções não podem ser falsas.

Por exemplo "Nas minhas férias, ou eu vou para Goiás, ou eu vou para São Paulo.". Essa frase utilizou duas vezes a expressão ou, comunicando que em nenhuma hipótese eu irei para os dois lugares durante minhas férias e que também eu garantidamente irei para um dos dois.

No JS nós não temos um operador específico para essa situação, tendo, então, que combinar as duas possibilidades com o uso de parênteses para isolar os operadores lógicos (semelhante a como fazemos na matemática), por exemplo:

*/


const goToSP = true;
const goToGO = false;

if ((goToSP === true && goToGO === false) || (goToSP === false && goToGO === true)){
    console.log('Eu fui para apenas um dos lugares.')
} else {
    console.log('Eu fui para os dois, ou para nenhum.');

}


/// Operador NOT

console.log((2+2) === 4);
console.log (!(2+2) === 4); // not 2+2 --> !(2+2)



//  Também podemos usar em strings e inverter o valor

let charmander = "Melhor Pokemón inicial.";

console.log(!charmander);

// Números

console.log(!42); //False
console.log(!0); //True --> Número 0 tem valor falsy no JS, seu valor invertido é true



// Valores nulos

console.log(!null); //True

// Valores indefinidos

console.log(!undefined); // True



