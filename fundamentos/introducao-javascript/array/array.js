const shoppingList = ['Arroz', 'Batata', 'Leite Ninho', 'Sucrilhos'];

console.log(shoppingList[0]);

const item = shoppingList[2];
console.log(item);

shoppingList[1] = 'Suco de Cajú';

console.log(shoppingList);


// push adiciona elemento ao final do Array
shoppingList.push('Cotonetes');

//Unshift adiciona elementos no início do Array
shoppingList.unshift('Água de Coco');

//pop remove o último elemento do array
shoppingList.pop();

//shift remove o primeiro elemento do Array
shoppingList.shift();



// Tamanho do array
console.log(shoppingList.length);


// Imprimindo o último elemento do array

console.log(shoppingList[shoppingList.length - 1]); // Se a lista tem 4, o lenght será 4, mas o índice 4 não existe, pois vai de 0 a 3, subtraímos um então.


shoppingList.push('Estilete');
console.log(shoppingList);
shoppingList.unshift('Milho');
console.log(shoppingList);


shoppingList.pop();
console.log(shoppingList);
shoppingList.shift();
console.log(shoppingList);



// Adicione o valor “Contato” no final do array menu.
// Altere o valor da variável menuServices para que ela passe a ter o valor “Serviços”. Isso deve ser feito através da variável menu.



const menu = ['Home', 'Serviços', 'Portfólio', 'Links'];
const menuServices = menu[1];

console.log(menuServices);
menu.push('Contato');
