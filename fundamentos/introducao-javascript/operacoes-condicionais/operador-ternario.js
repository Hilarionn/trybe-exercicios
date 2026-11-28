/* const personAge = 17;
const canVote = personAge >= 16 ? 'Pode votar!' : 'Não pode votar!';

console.log(canVote); */

// A sintaxe básica do operador ternário é:
'condição' ? 'retorno se verdadeira' : 'retorno se falsa';

/* let temperature = 35;
let weather = temperature > 30 ? 'Tá quente' : 'Tá de boa';

console.log(`A temperatura é ${temperature}, portanto, ${weather}.`);
*/


// Também pode ser feita sem o "Else", veja como fica:

let temperature = 20;
let weather = temperature > 30 && 'Tá quente';

console.log(`A temperatura é ${temperature}, portanto, ${weather}.`); // Portanto, false