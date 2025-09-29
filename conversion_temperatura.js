let celcius = parseFloat(prompt("Ingresa la temperatura en grados Celcius: °C")); //Solicitamos al usuario el valor en grados Celcius y lo convertimos a número decimal
let conversor = (celcius * 9/5) + 32; //Realizamos la conversión a grados Fahrenheit
alert("La temperatura en grados Fahrenheit es: °F " + conversor); //Mostramos el valor convertido al usuario