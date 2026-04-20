//Callback Function: A function is passed  as an agrument to another function and gets executed later.


/*
function greet(name:string, callback:(message:string)=>void){
console.log(name);
callback("Hello"); //Executing the callback function
}

// Callback function
function showMessage(message:string){
    console.log(message)
}


//calling the function bys passing the callback function
greet("Manikanta",showMessage)

*/






//Example2: callback Function

function results(a:number,b:number,callback:(result:number)=>void){
    let c=a+b;
    callback(c);
}

function displayDetails(result:number):void{
console.log(result);
}


results(1,2,displayDetails);

