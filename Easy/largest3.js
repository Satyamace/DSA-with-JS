const prompt = require("prompt-sync")();
let a = Number(prompt("Enter 1st Number: "))
let b = Number(prompt("Enter 2nd Number: "))
let c = Number(prompt("Enter 3rd Number: "))

let max = Math.max(a, Math.max(b, c))
console.log(max);



// largest digit in a Number

let n = Number(prompt("Enter a Number: "))
let large = 0;
while (n !== 0) {
    let digit = n % 10;
    if ( digit > large) {
        large = digit;
    }
    n = Math.floor( n / 10 )
}
console.log(large);


// Smallest in a number

let p = prompt('Enter a Number: ')
let min = 9;
while (p !== 0 ) {
    let last = p % 10;
    if (last < min) {
        min = last
    }
    p = Math.floor(p / 10)
}
console.log(min);
