let pessoa = {nome: "Bryan", idade: 16}
console.log(Object.keys(pessoa));

let carro = {marca: "Lamborghini", modelo: "Murciélago", ano: 2000}
console.log(Object.values(carro));

let livro = {Título: "Jurassic Park", ano: 1990, genero: "Terror - Ficção científica"}
console.log(Object.entries(livro));


function pegarChaves(objeto) {
  return Object.keys(objeto);
}


let pessoaa = { nome: "Charles", idade: 14, cidade: "Goiás" };
console.log(pegarChaves(pessoaa));



function pegarValores(objeto) {
  return Object.values(objeto);
}


let pessoa1 = { nome: "Kaue", idade: 17, cidade: "Goiânia" };

console.log(pegarValores(pessoa1));





function mostrarEntradas(aluno) {
  let entradas = Object.entries(aluno);

  console.log("Entradas do objeto:");
  for (let [chave, valor] of entradas) {
    console.log(chave + ": " + valor);
  }
}


let aluno = { nome: "Je", idade: 15, nota: 9.5 };

mostrarEntradas(aluno);



let produto = {nome: "Motosserra", valor: "1400R$", durabilidade: "12+ anos"}
console.log(Object.keys(produto));
console.log(Object.values(produto));

let filme = {Título: "Chainsaw Man: Reze Arc", Classificação: "Não recomendado para menores de 18 Anos", Estilo: "Anime"}
console.log(Object.keys(filme));

let usuario = {nome: "Kaue", amigos: "Je, Bryan, Emma, Gui", gostos: "Jogar"}
console.log(Object.keys(usuario));
console.log(Object.values(usuario));

let curso = {Curso: "Dev de Sistemas", Duração: "1 - 2 anos", Utilidade: "Aprende algumas habilidades na área da computação"}
console.log(Object.keys(curso));
console.log(Object.values(curso));
console.log(Object.entries(curso));
