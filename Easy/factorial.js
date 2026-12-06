const prompt = require("prompt-sync")();
const n = Number(prompt("Enter Number: "))
let fact = 1
if (n < 0 || !Number.isInteger(n)) {
    console.log("Enter a valid non-negative Integer");
    
}else {
    for (let i = 1; i <= n; i++) {
        fact *= i
    }
    console.log(`Factorial of ${n} is ${fact}`);
    
}