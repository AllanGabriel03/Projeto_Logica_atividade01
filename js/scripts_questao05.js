//Pegando elementos do DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//Capturando eventos do submit
formDados.addEventListener('submit', evt => {

    evt.preventDefault()

    const form_num = new FormData(formDados)

    let lado1 = parseFloat(form_num.get('lado1'))

    let lado2 = parseFloat(form_num.get('lado2'))

    let lado3 = parseFloat(form_num.get('lado3'))

    if(lado1 == lado2 && lado2 == lado3){
        divResultado.innerHTML = `É um Triângulo Equilátero`
    }else if(lado1 != lado2 && lado2 != lado3){
        divResultado.innerHTML = `É um Triângulo Escaleno`
    }else{
        divResultado.innerHTML = `É um Triângulo Isóscele`
    }

    
})