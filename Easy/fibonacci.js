const prompt = require("prompt-sync")();
let a = Number(prompt("Enter first no.: "));
let b = Number(prompt("Enter second no.: "));
const n = Number(prompt("Enter the number of terms: "));

for (let i = 1; i <= n; i++) {
console.log(a);

  let c = a + b;
  a = b;
  b = c;
}
