function obtenerEdad(cumple)
{
    const fechaHoy = new Date();
    const fechaNacimiento = new Date(cumple);

    const edad = fechaHoy.getFullYear() - fechaNacimiento.getFullYear();
    if (fechaHoy.getMonth() < fechaNacimiento.getMonth() || (fechaHoy.getMonth() === fechaNacimiento.getMonth() && fechaHoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }

    return edad;
}

function obtenerFrutas() 
{
    const frutas = ['Manzana', 'Banana', 'Cereza', 'Frutilla', 'Naranja', 'Pera', 'Uva', 'Kiwi', 'Ananá', 'Mango'];

    return frutas;
}

function existeFruta(frutaBuscada)
{
    const frutas = obtenerFrutas();
    return frutas.includes(frutaBuscada);
}

function obtenerNumeros()
{
    return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
}

function mostrarNombresA(nombres) {
    const nombresN = nombres.split(",")
    const nombresA = []

    for (const nombre of nombresN) {
        if (nombre.includes("a") || nombre.includes("A")) {
            nombresA.push(nombre)
        }
    }

    return nombresA
}

function reemplazarPalabras(texto, palabra1, palabra2) {
    let textoNuevo = ""

    if (texto.includes(palabra1)) { 
        textoNuevo = texto.replaceAll(palabra1, palabra2)
    }

    return textoNuevo
}

  function totalObjetos(pedidos) 
        {
        let total = 0;
        const array = pedidos.split(",");
        
        for (let i = 0; i < array.length; i++) {
            const partes = array[i].split(":");
            total += parseFloat(partes[1]);
        }
        return total;
        }