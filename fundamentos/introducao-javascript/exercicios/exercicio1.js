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
