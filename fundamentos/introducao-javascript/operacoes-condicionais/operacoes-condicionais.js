const beenPrice = 10;
const totalMoney = 80;
let message = ''; //Inicialmente está recebendo um valor nulo.

if (totalMoney < beenPrice) {
    message = 'Você não possui saldo suficiente :(';
} else if (totalMoney === beenPrice){
    message = 'Você vai gastar todo o seu dinheiro.';
} else {
message = 'Pode comprar!';
};

console.log(message);



/*
var grade = 89;
let message = '';

if (grade >= 80) {
  message = 'Parabéns, você faz parte do grupo de pessoas aprovadas!';
  3;
} else if ((grade < 80) & (grade > 60)) {
  message = 'Você está na nossa lista de espera';
} else {
  message = 'Infelizmente, você reprovou';
}

console.log(message);
*/