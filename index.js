let nome = "Murillo";

console.log(nome.toUpperCase()); 

let frase = "SERVIÇOS SUJOS FEITO DE UMA FORMA BARATA"

console.log(frase.toLowerCase()); 

console.log(frase.includes("JavaScript")); 

let texto = "É nesse momento que ? alcança sua rotação áurea perfeita, então sim, ele consegue atingir o Spin Infinito.";

console.log(texto.includes("sim")); 

let palavra1 = "Concatene";
let palavra2 = "Concatene 2";

console.log(palavra1.toUpperCase()) + console.log(palavra2.toUpperCase()); 



let frutas = ["Melancia", "Melão", "Cereja" ];

frutas.push("Pera");

console.log(frutas)


let itens = ["Espada", "Motosserra", "Canivete"];

itens.pop();

console.log(itens);


let numeros = [2, 4, 6];


let dobrados = numeros.map(n => n * 2);


console.log("Original:", numeros);  
console.log("Dobrados:", dobrados); 



let nomes = ["white snake", "c-moon", "made in heaven"];

let nomesMaiusculos = nomes.map(nome => nome.toUpperCase());

console.log(nomesMaiusculos);


let skills = [1, 3, 5]

skills.push(2, 4);

skills.pop()

console.log(skills)


let carro = { marca: "Lamborghini", modelo: "Murciélago", ano: 2001 };


console.log(Object.keys(carro)); 


console.log(Object.values(carro)); 


console.log(Object.entries(carro));

let jogador = { nome: "Kaká", time: "A.C. Milan", ano: 2007 };


console.log(Object.keys(jogador)); 


console.log(Object.values(jogador)); 


console.log(Object.entries(jogador));

