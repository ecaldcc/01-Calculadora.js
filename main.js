//selecciono la pantalla 
const pantalla = document.forms.Calculadora.resp;

//Seleccionamos los numeros en este caso los tengo identidicacos con la clase gray
const btnNumeros = document.querySelectorAll('.gray');

//seleccionamos los operadores
const btnOperadores = document.querySelectorAll('.orange');


// Indicador global si se acaba de mostrar un resultado
let resultado = false;
const agregarNumeros = function(event) {
    const numeroPresionado = event.target.value;

    if(numeroPresionado === "."){
        //evalua y separa el contenido de la pantalla creando un arreglo separado por los operadores
        const numeros = pantalla.value.split(/[\+\-\*\/]/);
        //obtenemos el ultimo numero
        const ultimoNumero = numeros[numeros.length -1];
        //si el ultimo numero ya incluye un punto, termina para no agregar otro punto
        if (ultimoNumero.includes(".")) {
            return;
            
        }

    }

    if(resultado) {
        pantalla.value = event.target.value;
        resultado = false;
    }else{
        pantalla.value += event.target.value;
    }
}

const agregarOperadores = function (event) {
    const dato = event.target.value;
    

    switch(dato) {
        case 'AC':
            pantalla.value = '';
            break;

        case '⌫':
            pantalla.value = pantalla.value.slice(0,-1);
            break;

        case '=':
            try {
                pantalla.value = eval(pantalla.value)
                resultado = true;
            } catch (error) {
                pantalla.value = 'error';
                resultado = true;
            }
        break;

        default:
            pantalla.value +=dato;
            resultado = false;
            
        break;
    }

    
}

btnNumeros.forEach(boton => {
    boton.addEventListener('click', agregarNumeros)
})

btnOperadores.forEach(boton => {
    boton.addEventListener('click', agregarOperadores)
})