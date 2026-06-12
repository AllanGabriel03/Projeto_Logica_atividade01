//Pegando elementos do DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//Capturando eventos do submit
formDados.addEventListener('submit', evt => {

    evt.preventDefault()

    const form_num = new FormData(formDados)

    let nome = (form_num.get('nome'))

    let nota1 = parseFloat(form_num.get('nota1'))

    let nota2 = parseFloat(form_num.get('nota2'))

    let nota3 = parseFloat(form_num.get('nota3'))

    let media = (nota1 + nota2 + nota3) / 3


    if(media >= 6){
        divResultado.innerHTML = `${nome} tem a média de ${media} e está Aprovado`
    }else{
        divResultado.innerHTML = `${nome} tem a média de ${media} e está Reprovado`
    }

    
})