const prompt = require("prompt-sync")();
const n = Number(prompt("Enter Number: "))
let prime = true
if (n <= 1) {
    prime = false
}
for( let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
        prime = false
        break
    }
}
console.log(prime ? "Prime" : "NotPrime");

