/**** Escreva o código abaixo 👇******/

// Questão 1
function somar(a, b){
  return a + b; 
}

// Questão 2
function multiplicar(a, b){
  return a * b; 
}

// Questão 3
function subtrair(a, b){
  return a - b; 
}

// Questão 4
function dividir(a, b){
  if (b === 0){
    return "Erro: divisão por zero."
  } 
  else{
    return a / b;
  }
}

// Questão 5
function calcularMedia(n1, n2, n3, n4){
  return (n1 + n2 + n3 + n4) / 4;
}

//Questão 6
function elevarPotencia(base, expoente){
  return Math.pow(base, expoente);
}

//Questão 7
function calcularAreaRetangulo(largura, altura){
  return multiplicar(largura, altura);
}

//Questão 8
function verificarParOuImpar(numero){
  if (numero % 2 === 0){
    return "par";
  }
  else{
    return "ímpar";
  }
}

//Questão 9
function calcularRaizQuadrada(numero){
  return Math.sqrt(numero);
}

//Questão 10
function calcularHipotenusa(cateto1, cateto2){
  const quadradoCateto1 = elevarPotencia(cateto1, 2);
  const quadradoCateto2 = elevarPotencia(cateto2, 2);
  const somaDosQuadrados = somar(quadradoCateto1, quadradoCateto2);
  return calcularRaizQuadrada(somaDosQuadrados);

/**** Escreva o código acima ☝️******/

//Não altere as linhas abaixo
module.exports = {
  somar,
  multiplicar,
  subtrair,
  dividir,
  calcularMedia,
  elevarPotencia,
  calcularAreaRetangulo,
  verificarParOuImpar,
  calcularRaizQuadrada,
  calcularHipotenusa,
};
