//1 - Dado um array de números, crie um novo array apenas com os números pares. (filter)
let numerosss = [1, 2, 3, 4, 5, 6]

let numerosssFiltrados = numerosss.filter(numero => numero%2 === 0)
console.log(numerosssFiltrados)

//2 - A partir de um array, retorne apenas os números maiores que 10. (forEach)
let valores = [5, 12, 8, 20, 3, 15]
valores.forEach(vslor => {
    if (valor > 10)
})


//3 - Dado um array de nomes, retorne somente os nomes com menos de 5 letras. (utilize o forEach)
let nominhos = ["Ana", "João", "Gabriel", "Lu"]


//4 - A partir de um array de números, filtre apenas os elementos que não sejam zero. (filter)
let listas = [0, 1, 0, 3, 5, 0, 7]


//5 - Crie um array com 3 países e remova o último país.
let paises = ["Brasil", "Argentina", "Chile"]


/**6 - Crie uma variável senha que recebe uma string. Faça uma 
validação para verificar quantos caracteres tem a senha. Caso 
seja menor que 8 informe para o usuário que o mínimo de 
caracteres para senha é 8. Caso contrario, mostre, “senha 
válida”
 */