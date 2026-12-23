// Input: 35758
// output: 5
let num = 35758;
let count = 0;
while( num > 0){
    num = Math.floor(num / 10)
    count++
}
console.log(count);
//time complexity = O(logn)=> evey no. divided by 10
//space complexity  = O(1) => no extra memory used only static variables used.
