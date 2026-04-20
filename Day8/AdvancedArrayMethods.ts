// forEach(), map(), filter(), reduce(), some(), every()
// These methods takes function as paramters

//forEach() - executes a function once for each array element. It takes function once for each array element.

/* syntax : 
        array.forEach( function (currentValues, index, array)){ } )  
        */

/*currentValue - The current elemnt being processed in the array
  index(optional) - The index of the current element being processed in the array.
  array(optional) - The array the current element belongs to
*/

//Ex1: Get index of all the elements along with elements

let primes:Array<number>=[2,3,5,7,9,11,13,17,19];
console.log("*****Printing elements along with index using for loop....");

for(let i in primes){
    console.log(i, primes[i]);
}

console.log("*******printing elements along with index using for....method");

let fruit:Array<string>=["mango","kiwi","Pomo","banana","orange"];

fruit.forEach(function (element, index){
    console.log(`${index} , ${element}`);
})


// Convert the lower case to uppercase

fruit.forEach((element)=>{
  console.log(element.toUpperCase());
})



// Map() - creates new array with the result of calling the function an every element of an array.
/* It takes function as a parameter 
  - Returns the same number of elements that we have in original array */


// syntax : array.map(function(currentValue, index, array){})

//Ex1: get square of all the numbers in an array Ex:[1,2,3] then result should be [1,4,9]

console.log("*******Map()*******")
let num:number[]=[1,2,3,4,5];
let square=nums.map(function(element){
  return (element * element);
})
console.log(`squared nums:  ${square}`);
console.log(`original number:  ${num}`);


//Ex2: Printing the double the number in an array ex:[1,2,3] then result should be [1,4,6]

let double=num.map((element) =>{
  return (element*2)
})

console.log(`Double numbers: ${double}`);
console.log(`original number:  ${num}`);
