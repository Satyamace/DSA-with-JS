const prompt = require("prompt-sync")();
let n = Number(prompt('Enter a Number: '))

let temp = n;
let digits = String(n).length;
let sum = 0;

while (n !== 0) {
    let digit = n % 10;
    sum += digit ** digits
    n = Math.floor( n / 10)
}
console.log(temp === sum ? "Armstrong Number" : "Not Armstrong");
