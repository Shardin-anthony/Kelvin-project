// This line of code is using the variable constant because this variable will remain the same
const kelvin = 234;
// This line of code subtracts 273 from the original number, and stores this values in the variable celsius
var celsius = (kelvin - 273);
// The fahr variable stores the value of celsius multiplied by (9/5) and adds 32 thus converting it to fahrenheit  
var fahrenheit = (celsius * (9/5) + 32);
// This line declares a new variable Message and inputs the fahr var using the Math.floor built in function
var message = `The temperature is ${Math.floor(fahrenheit)} degrees Fahrenheit`;
// This line prints the string in the console
console.log(message)
