
let nome = "Luana"//variavel nome e valor atribuido
let idade = 19

console.log("Olá, " + nome + " minha idade é " + idade) //Exibe a mensagem no terminal. + nome é a concatenização.
/**vários
 * comentarios
 */

//tipo boolean
let estaLigado = true 

console.log(typeof nome)

let frutas = ["Maçã", "Uva", "Abacaxi"]
let frutinhas = [] //vetor vazio

console.log(frutas[0])
console.log(frutas[1])
console.log(frutas[2])
console.log(frutas[3])

frutas.push("Banana") //adiciona elemento no final do vetor

console.log(frutas)

frutas.pop() //tira elemento do final do vetor

console.log(frutas)

let numeros = [10, 20, 30, 40, 50]
console.log(numeros.length) //fala a quantidade total de termos

let senha = "123.qwe"
console.log(senha.length)

if (senha.length < 8) { //if = se---else = senão
    console.log("Senha deve conter no mínimo 8 caracteres.")
}

let nomes = ["Ana", "Ana", "Pedro", "João"]
let nomesFiltrados = nomes.filter(nome => nome === "Ana") //cria vetor aparti do vetor anterior filltrando a váriavel desejada.
console.log(nomesFiltrados) //[Ana,Ana]

let num = [1, 2, 3, 4, 5]
let dobroNumeros = num.map(numero => numero * 2) // => função, cria o vetor aparti do anterior multiplicando cada número
console.log(dobroNumeros)

num[3] * 2 //múltiplica um ìndice espexifico

let cores = ["Azul", "Amarelo", "Rosa"]

cores.forEach(cor => {
    console.log("Cor: " + cor) //Só percorre o vetor, sem criar um vetor novo
})
