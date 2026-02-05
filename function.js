// Task-1
// Take four parameters. Multiply the four numbers and then return the result

function MultiplyNumbers(a,b,c,d){
    let result= a*b*c*d;
    console.log(result);
    return result

}
let Multiply = MultiplyNumbers(2,4,6,8)
console.log(Multiply);

// Task-2
// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

const numbers = 98;
function oddEvenCondition(numbers){
    if(numbers%2 === 1){
        let result = numbers*2
        return result
    }
    else{
        let result = numbers/2
        return result
    }
}
let result = oddEvenCondition(numbers)
console.log(result);

// Task-3
// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.-
let arrays = [2, 3, 4, 5];
function make_avg(arrays) {
  let num = 0;
  for (const arr of arrays) {
    num = arr + num;
    console.log(num);
  }
  let result = num / arrays.length;
    return result;
}
let answer = make_avg(arrays);
console.log(answer);
