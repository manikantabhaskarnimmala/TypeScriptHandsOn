//Named Functions: A function that is declared with a name is called Named Function.

/*Syntax
function functionName(parameters (optional)): returnType
{
  //Block of code
}

functionName(); // Cllaing a function or Invoking the function

*/

//Example1: Named Function with no parameters and return type

console.log("********Named Function with no parameters")
function display1():void{
    console.log("Welcome to TypeScript")
}
display1(); //calling a function


//Example2: Named function with parametrs and returnType

console.log("******Named Function wit Parameters*******")
function add(n:number, m:number):number{
    return (n+m);
}

add(2,3);

let x1:number=add(2,3);

console.log(x1);



//Example3: Named Function with rest parameters - single type


console.log("******Named Function with rest parameters-single type******")
function addNums(...nums:number[]):number{

    let i:number,sum:number=0;

    for(i=0;i<nums.length;i++){
        sum=sum+nums[i];
        }
    console.log("sum of numbers",sum);
    return sum;
}

addNums(1,2,3); // sum of number 6
addNums(1,2); // sum of numbers 3



//Eaxmple4: Named function with rest parameters - multiple types

console.log("*******Named Function with rest parameters-Multiple Types*******")
function findElements(...elements:(number | string)[]): number{
return elements.length;
}
findElements("mani", "kanta", 1,2,"@");


//Examples5: Named function with optional parameters 

console.log("****Named Function with optional parameters****")

function displayDetail(id:number,name?:string, emailId?:string): void{
console.log("ID", id);
console.log("name",name);
if(emailId !== undefined){
    console.log("emailId", emailId);
}
}
displayDetail(123, "Manikanta", "manikanta@gmail.com");
displayDetail(123, "Charan");


//Example6: Named function with default parameters
console.log("*******Named Function with default parameters******")

function calculationDiscount(price: number, rate:number=0.50): void{
let discount=price*rate;
console.log("Discount Amount ",discount);
}
calculationDiscount(1000,0.30) //300
calculationDiscount(1000);