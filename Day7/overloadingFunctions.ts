//Overlaoding Functions: Function overloading allows you to define multiple versions of a functions with the same name but different parameters or return type.


//Steps:
//1. write a signature of the functions
//2. Implement a function(1 function)
//3. calling the function


//Signature: A function without having a implementation or a function withpout having a body is called a function

//Example1: Different parameters types with same return type


/*
//Signature of the function
function getInfo(id: number):string
function getInfo(name: string):string



//implementation of the function
function getInfo(param: number |string):string{
    if((typeof param )=== "number"){
        console.log(param," is user id")
        return(` ${param} is user Id`);
    }else{
        console.log(param," is user name")
        return(` ${param} is user name`);
    }
}


//Calling the function
console.log(getInfo(123));  // 123 id user Id
console.log(getInfo("Manikanta")); //Manikanta is user name

*/

//Example2: no. of parameters

/*
//Signature of the function
function addSum(...sum:number[]):number;

// Implementation of the function
function addSum(...sum:number[]):number{
 let i;
 let a:number=0;
 for(i=0;i<sum.length;i++){
    a+=sum[i];
 }
 return a;
}

//calling the function
console.log(addSum(1,2,3,4))// 10
console.log(addSum(1,2,3)) //6

*/

//ANother example
//signature of the function
function diffPara(a:number, b:number): number;
function diffPara(a:number, b:number, c:number):number;

//Implementing the function
function diffPara(a:number, b:number, c?:number):number
{
    if(typeof c!=="undefined")
    {
        return (a+b+c);
    }else{
    return (a+b);
    }
}
//calling the function
console.log(diffPara(1,2)); //3
console.log(diffPara(1,2,4)); //7


//example3: Differrent return type and differnet parameters

console.log("***********Diff return type and diff para*******")
//signature
function processInput(input:number):number;
function processInput(input:string):string;
//Implementation
function processInput(input:(number | string)): (string |number){

    if(typeof input==="string"){
        return input.toUpperCase();
    }else{
        return input**2;
    }
}
//Calling the functions
console.log(processInput("Manikanta")); //MANIKANTA
console.log(processInput(2)); //4



//Example4: diff parameters and same returntype

console.log("********diff parameters and same return type********")

//signature
function greet(name: string):string;
function greet(age: number):string;
function greet(isMarried:boolean):string;

//declaration
function greet(value:(string|number|boolean)):string{

    if(typeof value==="string"){
        return `hello ${value}`;
    }else if(typeof value==="number"){
        return `you are ${value} year's old`;
    }else{
        let res:string=value? "married":"unmarried";
        return res;
    }
}

//calling a function
console.log(greet("manikanta")); //
console.log(greet(25)); //You are 25 year's old
console.log(greet(false)); //unmarried






