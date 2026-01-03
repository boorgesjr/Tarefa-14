// aqui é uma variavel com varias informações
const user1 = {
    nome: "Luiz",
    idade: 28,
    email: "yashiroapx@email.com",
    ativo: true,
}

function mostrarPerfil(user1) {
// Na linha 10, estou nomiando valores as variaveis, pois na linha 1 tem apenas 1 variavel const,
// Aqui estou atribuindo os valores no user1 a cada nome de variavel, (obs: aqui posso mudar o nome da variavel se quiser)
    const {nome,idade,email,ativo } = user1
   
    // comando de imprimir
    console.log(`Nome: ${nome}`)
    console.log(`Idade: ${idade}`)
    console.log(`Email: ${email}`)
    console.log(`Ativo: ${ativo}`)
}

// executando a função
mostrarPerfil(user1)

console.log("--- Atualizacão true for false---")

// Alteração do valor da variavel ativo do user1, 
// Aqui eu chamo a variavel user1 e seleciono o ativo "user1.ativo", e faço alteração.
user1.ativo = false;


// executando a função
mostrarPerfil(user1)



