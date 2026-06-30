const capacidad_maxima = 1500;
var peso_total = 0;
var peso_caja = -1;

// mientras la caja no sea 0 y el peso total no pase los 1500
while (peso_caja != 0 && peso_total < capacidad_maxima) {
    
    //peso de la caja actual
    peso_caja = parseInt(prompt("Peso total actual: " + peso_total + " kg.\nIngrese el peso de la nueva caja (0 para finalizar):"));

    if (peso_caja > 0) {
        
        if (peso_total + peso_caja <= capacidad_maxima) {
            peso_total = peso_total + peso_caja;
        } else {
            alert("No se puede cargar. Esta caja de " + peso_caja + " kg supera la capacidad máxima del camión.");
        }

    }
}

alert("El camión sale con un peso total de: " + peso_total + " kg.");