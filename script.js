let nome = "Alan";
let idade= 18;
let cidade = "São Paulo";

console.log(nome);
console.log(idade);
console.log("Eu sou o " + nome + ", tenho " + idade + " anos e moro em " + cidade);

let nota1 = 8;
let nota2 = 6;
let media = (nota1 + nota2) / 2;
console.log("Media:" + media);
console.log(10 + 5);
console.log(10 - 5);
console.log(10 * 5);
console.log(10 / 5);
console.log(10 % 3);

if (media >= 7) { 
    console.log("Aprovado!");
} else {
    console.log("Reprovado");
} 
if (idade >= 18) {
    console.log("Maior de idade");
} else { 
    console.log("Menor de idade");
}
function saudar(nomePessoa) {
    console.log("Ola, " + nomePessoa + "! Bem-vindo a minha página");
} 

saudar("Alan");
saudar("visitante");

function somar(a,b) {
    return a + b;
}
let resultado = somar(10, 5);
console.log("10 + 5 = " + resultado);
