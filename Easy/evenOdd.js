const prompt = require("prompt-sync")();
const n = Number(prompt("Enter Number: "))
console.log(n % 2 === 0 ? "Even" : "Odd");
