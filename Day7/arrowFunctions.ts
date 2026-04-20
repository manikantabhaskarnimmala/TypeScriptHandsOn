/*
LAMBDA or ARROW Functions
Arrow Functions: Lanbda refers to anonymous functions in programming.
Lambda functions are a concise mechanism to represent anonymous functions

There are 3 parts to a lambda Function
1. Parameters - A functions may optionally have functions
2. The dat arrow notation/lambda notation (=>). It is also called as the "goes to operators"
3. Statment- represent the functions instruction set
*/


/*
Syntax
let variable = (parameters) =>
{
    //block of code
}
 variable();   
*/

//Example1: with no parameters & no return type
console.log("***********no parameters & no return type**********")
let msgArrowFunction=():void =>
{
    console.log("Hello TypeScript");
}
msgArrowFunction();


//Example2: with parameters and return type

console.log("******************with parameters and return type*******************")
let addNu=(a:number,b:number):number =>
{
    return (a*b);
}
console.log(addNu(50,0.1));


//Example3: Arrow function with Implicit return

//This is applicable only in Arrow function and only 1 single statement is applicable.

console.log("********Arrow Function with Implicit return*******")

let mulNums=(a :number, b:number): number =>(a*b) //no need of using curly braces and return statement
console.log(mulNums(1,2)); 


//Arrow function Example

let n1=function (a:number, b:number):number{

    return (a+b);
}


