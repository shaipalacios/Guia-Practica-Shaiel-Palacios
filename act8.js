var numero_secreto = 54;
var gano = false;

for (var intento = 1; intento <= 8; intento++) {
    
    var numero_usuario = parseInt(prompt("Intento " + intento + "/8. Ingrese un número:"));

    //ganaste
    if (numero_usuario === numero_secreto) {
        alert("¡Felicitaciones! ¡Ganaste!");
        gano = true;
        break; 
    } 

    //diferencia restando el mayor menos el menor
    var diferencia = 0;
    if (numero_usuario > numero_secreto) {
        diferencia = numero_usuario - numero_secreto; 
    } else {
        diferencia = numero_secreto - numero_usuario; 
    }

    //frío o caliente
    if (diferencia < 10) {
        alert("¡Caliente!");
    } else {
        alert("Frío");
    }
}

if (gano === false) {
    alert("Perdiste. El número era: " + numero_secreto);
}