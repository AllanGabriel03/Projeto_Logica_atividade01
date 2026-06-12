//Pegando elementos do DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//Capturando eventos do submit
formDados.addEventListener('submit', evt => {

    evt.preventDefault()

    const form_num = new FormData(formDados)

    let distancia = parseFloat(form_num.get('distancia'))

    let consumo = parseFloat(form_num.get('consumo'))

    let preco = parseFloat(form_num.get('preco'))

    let combustivelNecessario = (distancia / consumo)

    let valorTotal = (combustivelNecessario * preco)

    divResultado.innerHTML = `É necessário ${combustivelNecessario} litros. Valor total = R$${valorTotal}`
})