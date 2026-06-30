for (var i = 1; i <= 30; i++) {

    //múltiplo de los dos 3 y 5
    if (i % 3 === 0 && i % 5 === 0) {
        alert("FizzBuzz");
    } 
    //solo de 3
    else if (i % 3 === 0) {
        alert("Fizz");
    } 
    //solo de 5
    else if (i % 5 === 0) {
        alert("Buzz");
    } 
    //no cumple ninguna
    else {
        alert(i);
    }

}