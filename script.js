var peso;
var altura;
var imc;
var open;
var closeResultado;
var resu;
var resultado;



function calcular(event) {
    event.preventDefault();

    peso = document.getElementById("peso").value;
    altura = document.getElementById("altura").value;

    open = document.getElementById("open")
    closeResultado = document.getElementById("closeResultado")
    resu = document.getElementById("resu")

    resultado = document.getElementById("resultado")

    imc = peso / (altura * altura);

    if (peso === '' || altura === '') {
        resultado.innerHTML = "<h1>🚨Ops... Por favor, preencha corretamente🚨</h1>" 
    }
    else if (imc < 17) {
        resultado.innerHTML = "<h1>🚨Você está muito abaixo do seu peso!🚨</h1>" + `<p>Seu imc - ${imc.toFixed(2)}</p>`

    }
    else if (imc > 17 && imc <= 18.49) {
        resultado.innerHTML = "<h1>⚠️Você está abaixo do peso!⚠️</h1>" + `<p>Seu imc - ${imc.toFixed(2)}</p>`;
    }
    else if (imc >= 18.5 && imc < 24.99) {
        resultado.innerHTML = "<h1>🎉Parabéns, você está no seu peso ideal!🎉</h1>" + `<p>Seu imc - ${imc.toFixed(2)}</p>`;
    }
    else if (imc > 25 && imc <= 29.99) {
        resultado.innerHTML = "<h1>⚠️Cuidado! Você está acima do peso!⚠️ </h1>" + `<p>Seu imc - ${imc.toFixed(2)}</p>`;
    }
    else if (imc >= 30) {
        resultado.innerHTML = "<h1>🚨Você está pode está obeso!🚨</h1>" + `<p>Seu imc - ${imc.toFixed(2)}</p>`;
    }

    resu.style.display = 'block'

    closeResultado.onclick = () => {
        resu.style.display = 'none'
    }

    document.getElementById("peso").value = '';
    document.getElementById("altura").value = '';


}