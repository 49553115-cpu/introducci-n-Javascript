function ejercicio1() {
    const nombre = document.getElementById('nombre1').value;
    const cumple = document.getElementById('cumple1').value;
    const resultado = document.getElementById('resultado1');

    if (nombre == "" || cumple == "") {
        resultado.innerHTML = 'Por favor, ingresa ambos campos.';
        return;
    }
    else
        {
            resultado.innerHTML = `Hola "${nombre}", tenés "${obtenerEdad(cumple)}" años!`
        }

}

function buscarFrutas() {
    const fruta = document.getElementById('nuevaFruta').value;
    const resultado = document.getElementById('resultado2');

    if (existeFruta(fruta)) {
        resultado.innerHTML = 'La fruta "' + fruta + '" SI se encuentra en el array.';
    } else {
        resultado.innerHTML = 'La fruta "' + fruta + '" NO se encuentra en el array.';
    }
}

function listaFrutas() {
    const frutas = obtenerFrutas();
    const resultado = document.getElementById('frutas2');
    resultado.innerHTML = frutas.join(', ');
}

function compararNumeros()
{
    let result1;
    let result2;

    result1 = (10 == '10');
    result2 = (10 === '10');

    document.getElementById('resultado31').innerHTML = result1;
    document.getElementById('resultado32').innerHTML = result2;

}

    function mostrarCiudad() {
        const ciudad = {
            nombreCiudad: document.getElementById('ciudad4').value,
            fechaFundacion: document.getElementById('fundacion4').value,
            poblacion: document.getElementById('poblacion4').value,
            extension: document.getElementById('extension4').value
        };

        const resultado = document.getElementById('resultado4');
        resultado.innerHTML = ""; 

        for (const prop in ciudad) {
            if(ciudad[prop] === "") {
                ciudad[prop] = "No ingresado";
            }
            else{
            resultado.innerHTML += prop + ": " + ciudad[prop] + "<br>";
            }
        }
    }

    function mostrarNumeros() {
        const numeros = obtenerNumeros();
        const resultadoN = document.getElementById('resultadoN');
        resultadoN.innerHTML = numeros.join(', ');
        
        const resultadoD = document.getElementById('resultadoD');
        resultadoD.innerHTML = numeros.map(num => num * 2).join(', ');

    }

function asteriscos() {
  let linea = "";
  for (let i = 1; i <= 5; i++) {
    linea += "*";
    document.getElementById(i.toString()).innerHTML = linea;
  }
}

function asteriscos2() {
  for (let i = 1; i <= 5; i++) {
    let espacios = "-".repeat(5 - i);
    let asteriscos = "*".repeat(2 * i - 1);
    document.getElementById((i + 9).toString()).innerHTML = espacios + asteriscos + espacios;
  }
}
 
    function ejercicio7() {
    const nombres = document.getElementById('nombres').value
    const resultado = document.getElementById('resultadoSiete')

    if (nombres.includes(", ")) {
        if (mostrarNombresA(nombres) != "") {
            resultado.innerHTML = `Nombres con A: "${mostrarNombresA(nombres)}"`
        } else {
            resultado.innerHTML = `No hay nombres con A en la lista`

        }
    } else {
        resultado.innerHTML = `Error, No hay comas o espacios a la derecha de las comas`;
    }
}

    function ejercicio8() {
        const texto = document.getElementById('oracion8').value
        const palabra1 = document.getElementById('8palabra1').value
        const palabra2 = document.getElementById('8palabra2').value
        const resultado = document.getElementById('resultado8')

        if (reemplazarPalabras(texto, palabra1, palabra2) != "") {
            resultado.innerHTML = `Nueva oración: "${reemplazarPalabras(texto, palabra1, palabra2)}"`
        } else {
            resultado.innerHTML = `Error, NO esta la palabra "${palabra1}" en el texto.`
        }
}

        function cortarTexto()
         {
            const texto = document.getElementById("texto").value;
            const numero = parseInt(document.getElementById("numero").value);
            
            const resultado = texto.substring(0, numero);

            document.getElementById("resultado").innerHTML = resultado;
        }

        function separarLista() {
        const lista = document.getElementById("lista").value;
        const array = lista.split(",").map(e => e.trim());
        const resultado = array.join(" - ");
        
        document.getElementById("resultado10").innerHTML = resultado;
        }


        function ejercicio11() {
        const pedidos = document.getElementById("objetos11").value;
        const total = totalObjetos(pedidos);
        document.getElementById("resultado11").innerHTML = "El total es: $" + total;
        }

        

    