let cidade = ["São Paulo", "Belo Horizonte", "Rio de Janeiro"];
cidade.push("Juiz de Fora");
console.log(cidade);

let elemento = ["Ar", "Fogo", "Água"];
elemento.pop();
console.log(elemento)

let numeros = [2, 4, 6];


let dobrados = numeros.map(n => n * 2);


console.log("Original:", numeros);  
console.log("Dobrados:", dobrados); 

let nomes = ["js", "é ", "paia"];

let nomesMaiusculos = nomes.map(nome => nome.toUpperCase());

console.log(nomesMaiusculos);

let jewels = [1, 3, 5]

jewels.push(2, 4);

jewels.pop()

console.log(jewels);


function dobrarPreço (preços) {
  let preçosvezes11 = preços.map(function(preço1) {
    return preço1 * 1.10;
  });
  return preçosvezes11;
}

let preçoOriginal = [100];
let resultado = dobrarPreço(preçoOriginal);

console.log("Preço 10% mais caro:", resultado);





function idades1mais(idades) {
  let idadesmais1 = idades.map(function(idade) {
    return idade + 1;
  });
  return idadesmais1;
}

let idadesoriginais = [9, 17, 16];
let resultadoo = idades1mais(idadesoriginais);

console.log("Idades com 1 adicionado:", resultadoo);



function palavrasMinusculas(array) {
  return array.map(function(palavra) {
    return palavra.toLowerCase();
  });
}


let palavras = ["BLOOD", "DRAGON", "ECLIPSE", "EMPEROR", "REQUIEM"];
let resultado1 = palavrasMinusculas(palavras);

console.log(resultado1);

function corArray(cor) {
    cor = "Escarlate"; 
    return cor;       
}

let cor = "Vermelho";
let coratualizada = corArray(cor);

console.log(coratualizada); 


function removerUltimoNumero(numeros) {
  let removido = numeros.pop();

  console.log("Número removido:", removido);


  return numeros;
}

let lista = [10, 20, 30, 40];
let novaLista = removerUltimoNumero(lista);

console.log("Novo array:", novaLista);
