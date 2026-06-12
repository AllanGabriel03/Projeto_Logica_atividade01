//Pegando elementos do DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//Capturando eventos do submit
formDados.addEventListener('submit', evt => {

    evt.preventDefault()

    const form_num = new FormData(formDados)

    let nome = (form_num.get('nome'))

    let altura = parseFloat(form_num.get('altura'))

    let peso = parseFloat(form_num.get('peso'))

    let imc = (peso / (altura * altura))


    console.log(imc)

    if(imc < 20){
        divResultado.innerHTML = `${nome} está abaixo do peso`
    }else if(imc >= 20 && imc <= 25){
        divResultado.innerHTML = `${nome} está normal`
    }else if(imc >= 25 && imc <= 30){
        divResultado.innerHTML = `${nome} está com excesso de peso`
    }else if(imc >= 30 && imc <= 35){
        divResultado.innerHTML = `${nome} está com obesidade`
    }else{
        divResultado.innerHTML = `${nome} está com obesidade mórbida`
    }

    
})