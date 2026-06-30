var suma = 0;
var cantidadAptas = 0;
var cantidadNoAptas = 0;
var promedio = 0;
var longitud = 0;

do {
    longitud = parseInt(prompt("Ingrese longitud de la pieza (0 para salir):"));

    if (longitud != 0 && !isNaN(longitud)) {
        
        if (longitud >= 25 && longitud <= 30) {
            suma = sumaAptas + longitud; 
            cantidadAptas = cantidadAptas + 1;
        } else {
            cantidadNoAptas = cantidadNoAptas + 1;
        }
        
    }

} while (longitud != 0);

if (cantidadAptas > 0) {
    promedio = suma / cantidadAptas;
}


alert("Promedio de longitud de las piezas aptas: " + promedio);
alert("Cantidad de piezas no aptas: " + cantidadNoAptas);