

//function that takes the callback function
function fetechData(a:string, b:string, callback:(name:string)=> void):void{
    console.log("fetchData");
    console.log("waiting for 2 seconds");
    setTimeout(()=>{
        let result=a+b;
    detailsDisplay(result);
},2000)
    
}

//callback function
function detailsDisplay(name:string):void{
console.log(name);
}

//calling the function by passing the callback function
fetechData("mani","kanta",detailsDisplay)