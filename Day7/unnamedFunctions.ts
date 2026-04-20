//unnamed functions: functions which is declared without a name is called nameless or unamed function.
// the function is assigned to a variable which acts as it's name.




/*
Syntax

let variable=function(parameters)
{
//function body
}
console.log(variable());

*/


// Example 1: simple function

let msg=function(): string
{
    return "Hello TypeScript";
}
console.log(msg()); // Hello TypeScript


//Example2: unnamed function with parameters



let multiply=function(a:number, b:number):number{
    return a*b;
}
console.log(multiply(2,4));




//example3: unnamed function with rest parameters
console.log("*********unnamed function with rest parameters")
let values=function(...value:number[]):number{

    let i;
    let sum:number=0;
    for(i=0;i<value.length;i++){
        sum=sum+value[i];
    }
        return sum;
} 
console.log(values(1,2,3,4,5,6));


//another example

let names=function(...name:string[]): void{
    let i;
    console.log(name.length)
        for(i=0;i<name.length;i++){
              console.log(name[i]);
        } 
}
names("manikanta","Kiran","charn")


//Example 4: unnamed function with rest parameters of multiple types

console.log("*********unnamed function with rest parameters of multiple types*********")

let size=function (...data:(number | string)[]):number{
    return data.length
    
}

console.log(size("Manikanta", "Kiran", 1, 2,3,4));



