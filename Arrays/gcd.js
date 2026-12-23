let a = 102;
let b = 1088;
 
while(b !== 0 ) {
    let rem = a % b;
    a = b;
    b = rem;
}
console.log(`Gcd:`, a);
