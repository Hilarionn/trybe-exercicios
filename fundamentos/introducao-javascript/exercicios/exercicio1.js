console.log('Imprimindo o maior de dois números:');

const numero1 = 10;
const numero2 = 20;

const status = numero1 > numero2 ? `${numero1}` : `${numero2}`
console.log(status);

// ==================================================================================================================================
console.log('Imprimindo o maior de três números:');
const numero3 = 30;

if (numero1 > numero2 && numero1 > numero3){
    console.log(numero1)
} else if (numero1 > numero2 && numero1 < numero3){
    console.log(numero3);
    
} else if (numero1 < numero2 && numero1 < numero3){
    if(numero2 < numero3){
        console.log(numero3)
    } else {console.log(numero2)}
};


// ==================================================================================================================================
console.log('Imprimindo se os ângulos de um triângulo são válidos - False / True');

const angulo1 = 'Abroba';
const angulo2 = 10;
const angulo3 = 140;

if (typeof angulo1  === 'number'&& typeof angulo2 === 'number' && typeof angulo3 === 'number'){



let soma = (angulo1 + angulo2 + angulo3);

if (soma === 180){
    console.log(`Os ângulos são válidos, a soma totaliza 180º: ${angulo1} + ${angulo2} + ${angulo3} = ${soma}`);
    soma = true;
    console.log(soma)
} else {
    console.log(`Os ângulos não são válidos, a soma não totaliza 180º: ${angulo1} + ${angulo2} + ${angulo3} = ${soma}`); 
    soma = false
    console.log(soma);
};

} else{
    soma = false
    console.log(`Inválido! Um ou mais ângulos não são do tipo "Number": ${angulo1}, ${angulo2}, ${angulo3}, portanto, ${soma}.`)
}

// ==================================================================================================================================

const peca = 'Rainha'
switch (peca) {
    case "Torre":
        console.log('A torre só pode se movimentar horizontalmente ou verticalmente, sem limite de casas, até a próxima peça');
        
        break;
    case "Peão":
        console.log('O peão só pode se movimentar uma casa pra frente, exceto na primeira jogada, que pode andar duas, e para comer, apenas uma na diagonal.');

    case "Cavalo":
        console.log('O cavalo se movimenta em L');
        
        break;
    
    case "Rainha":
        console.log('A Rainha se movimenta livremente.');
        
        break;

    case "Rei":
        console.log('O Rei se movimenta livremente mas apenas uma casa ao seu redor.');


    break;
    case "Bispo":
        console.log('O Bispo se movimenta apenas na diagonal.');
        
        break;
        
        
    default:
        console.log('Peça inválida.');
        break;
};

// ==================================================================================================================================


console.log('Imprimindo TRUE se ao menos uma das três variáveis for de valor PAR');

let valida = true;
if((numero1 % 2 == 0) || (numero2 % 2 == 0) || (numero3 % 2 == 0)){

    
} else {
    valida = false;
}
 console.log(valida);


 // ==================================================================================================================================


 console.log('Cálculo de salário líquido a ser recebido');
 
 const salarioBruto = 6000;
 let percentualInss;
 const aliquotaMaxima = 570.88;

if(salarioBruto <= 1556.94) {
    percentualInss = 8;
} else if(salarioBruto >= 1556.95 && salarioBruto <= 2594.92){
    percentualInss = 9;
} else if( salarioBruto >= 2594.93 && salarioBruto <= 5189.82){
    percentualInss = 11;
} else {
    percentualInss = null;
}

 const aliquotaINSS = percentualInss === null ? aliquotaMaxima : salarioBruto / 100 * percentualInss;

 console.log(aliquotaINSS.toFixed(2));

 // imposto de renda

 let parcelaFixa;
 let aliquotaIr;


 if (salarioBruto <= 1903.98){
    aliquotaIr = 0;
    parcelaFixa = 0;
 }else if (salarioBruto > 1903.89 && salarioBruto <= 2826.65){
    aliquotaIr = 7.5;
    parcelaFixa = 142.80;
 } else if (salarioBruto >= 2826.66 && salarioBruto <= 3751.05){
    aliquotaIr = 15;
    parcelaFixa = 354.80
 } else if(salarioBruto >= 3751.06 && salarioBruto <= 4664.68){
    aliquotaIr = 22.5;
    parcelaFixa = 636.13;
 } else if (salarioBruto > 4664.68){
    aliquotaIr  = 27.5;
    parcelaFixa = 869.36;
 };

 const resultado = ((salarioBruto / 100 * aliquotaIr) - parcelaFixa);

 console.log(salarioBruto - resultado);
 
 