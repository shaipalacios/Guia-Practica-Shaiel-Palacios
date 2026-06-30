var n1 = parseInt(prompt("Ingrese N1: "))
var n2 = parseInt(prompt("Ingrese N2: "))
var n3 = parseInt(prompt("Ingrese N3: "))


if (n1 === n2) {
    alert("El resultado es: " + (n1+n2+n3))
}
else if (n1 < n2) {
    alert("El resultado es: " + (n1*n2))
}
else {
    alert("El resultado es: " + ((n1/n2)*n3))
}

