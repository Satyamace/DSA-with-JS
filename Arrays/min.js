//Input= [3, 7, 2, 9, 1]
//output = 1
let arr = [3, 7, 2, 9, 1];
let min = arr[0];
for(let i = 1; i < arr.length; i++){
    if(arr[i] < min){
        min = arr[i]
    }
}
console.log(min);
//time complexity = O(n)
//space complexity = O(1)