//1 - Dado um array de números, crie um novo array apenas com os números pares. (filter)
let numerosss = [1, 2, 3, 4, 5, 6]

let numerosssFiltrados = numerosss.filter(numero => numero%2 === 0)
console.log(numerosssFiltrados)

//2 - A partir de um array, retorne apenas os números maiores que 10. (forEach)
let valores = [5, 12, 8, 20, 3, 15]
valores.forEach(valor => {
    if (valor > 10){
        console.log(valor)
    }
})


//3 - Dado um array de nomes, retorne somente os nomes com menos de 5 letras. (utilize o forEach)
let nomes = ["Ana", "João", "Gabriel", "Lu"]

nomes.forEach(nome => {
    if (nome.length < 5){
        console.log(nome)
    }
})

//4 - A partir de um array de números, filtre apenas os elementos que não sejam zero. (filter)
let listas = [0, 1, 0, 3, 5, 0, 7]
let numeroMaior = listas.filter(numero => numero !== 0)
console.log(numeroMaior)

//5 - Crie um array com 3 países e remova o último país.
let paises = ["Brasil", "Argentina", "Chile"]
paises.pop()
console.log(paises)

/**6 - Crie uma variável senha que recebe uma string. Faça uma 
validação para verificar quantos caracteres tem a senha. Caso 
seja menor que 8 informe para o usuário que o mínimo de 
caracteres para senha é 8. Caso contrario, mostre, “senha 
válida”
 */
let senha = "12345678"
console.log(senha.length)
if (senha.length < 8){
    console.log("O mínimo de caracteres para senha é 8")
} else {
    console.log("senha válida")
}