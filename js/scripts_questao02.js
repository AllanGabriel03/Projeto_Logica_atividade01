//Pegando elemento do DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//Capturando eventos do submit
formDados.addEventListener('submit', evt => {

    evt.preventDefault()

    const form_num = new FormData(formDados)

    let largura = parseFloat(form_num.get('largura'))
    let altura = parseFloat(form_num.get('altura'))

    let area = (largura * altura)
    let litrosdetinta = (area/2)

    divResultado.innerHTML = `Área = ${area} metros, será necessário ${litrosdetinta} litros de tinta`
})