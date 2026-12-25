function factorial(n) {
    if(n === 0 || n === 1){
        return 1;
    }
    return n * factorial(n -1);
}
console.log(factorial(5));

function fcIterative(y) {
    let result = 1;
    for (let index = 1; index <= y; index++) {
        result *= index
    }
    return result
}
console.log(fcIterative(5));



//sum of first n natural numbers
 
function sum(x) {
    if(x === 1) {
        return 1;
    }
    return x + sum(x - 1)
}
console.log(sum(5));
