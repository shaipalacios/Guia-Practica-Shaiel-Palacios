var subtotal = 0;
var descuento_super = 0;
var descuento_jubilado = 0;
var total_final = 0;

var precio = parseFloat(prompt("Ingrese el precio del producto (número negativo para terminar):"));

while (precio >= 0) {
    subtotal = subtotal + precio; 
    
    precio = parseFloat(prompt("Ingrese el precio del siguiente producto (número negativo para terminar):"));
}

//supera los $20.000
if (subtotal > 20000) {
    descuento_super = subtotal * 0.10; 
}

//es jubilado
var es_jubilado = prompt("¿El cliente es Jubilado? (escriba: si / no)");

if (es_jubilado === "si") {
    descuento_jubilado = (subtotal - descuento_super) * 0.15;
}

total_final = subtotal - descuento_super - descuento_jubilado;

alert("Subtotal: $" + subtotal);
alert("Descuento Supermercado (10%): $" + descuento_super);
alert("Descuento Jubilado (15%): $" + descuento_jubilado);
alert("TOTAL FINAL A PAGAR: $" + total_final);