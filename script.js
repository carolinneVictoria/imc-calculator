var peso;
var altura;
var imc;
var resultado;

function calcular(event){
    event.preventDefault();

    peso = parseFloat(document.getElementById('peso').value);
    altura = parseFloat(document.getElementById('altura').value);

    resultado = document.getElementById('resultado');

    if(!peso || !altura){
        resultado.innerHTML = "<p>Digite valores válidos!</p>";
        return false;
    }

    imc = peso / (altura * altura);

    if(imc < 17){
        resultado.innerHTML = `
        <p>Seu IMC é</p>
        <h2>${imc.toFixed(2)}</h2>
        <p>Cuidado, você está muito abaixo do peso!</p>
        `;

    } else if(imc >= 17 && imc < 18.5){
        resultado.innerHTML = `
        <p>Seu IMC é</p>
        <h2>${imc.toFixed(2)}</h2>
        <p>Você está abaixo do peso!</p>
        `;

    } else if(imc >= 18.5 && imc < 25){
        resultado.innerHTML = `
        <p>Seu IMC é</p>
        <h2>${imc.toFixed(2)}</h2>
        <p>Você está no peso ideal!</p>
        `;

    } else if(imc >= 25 && imc < 30){
        resultado.innerHTML = `
        <p>Seu IMC é</p>
        <h2>${imc.toFixed(2)}</h2>
        <p>Você está acima do peso!</p>
        `;

    } else {
        resultado.innerHTML = `
        <p>Seu IMC é</p>
        <h2>${imc.toFixed(2)}</h2>
        <p>Cuidado, obesidade!</p>
        `;
    }

    resultado.classList.add("mostrar");

    document.getElementById('peso').value = '';
    document.getElementById('altura').value = '';

    return false;
}