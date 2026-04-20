//Array: it is a special type of variable that stores multiple values.

//Declaration of array

//1. Using Leteral
let students:string[]=[]; // Declartion 

//Initalization / Assigen values
students[0]="manikanta";
students[1]="Kiran";
students[2]="charan";
students[3]="Sai";
students[4]="Bhanu";
console.log(students);

//Declaration + Initialization

let fellows:string[]=["Maniikanta", "Kiran", "Charan"];

console.log(fellows);



//2.Using Generic any (array<t>)


let empName:Array<string>=["manikanta", "kiran"];
let empId:Array<number>=[1,2,3,345];
let empData:Array<any>=["manikanta",123,"KIran"];

console.log(`${empName} ${empId} ${empData}`);

//Iterating over an array using a traditional for loop
for(let i=0;i<empName.length;i++){
console.log(`values ${empName[i]}`);
}

//Iterating using the "for.....in" loop (indexes)

console.log("**********using for......in  loop***")
for(let i in empId){
    console.log(empId[i]);
}

//Iterating using the "for....of" loop (values)

console.log("*******using for.....of loop****")

for(let values of empData){
    console.log(values);
}


//Pasing an array into function and finding the value

console.log("*******Passing an array into function and finding the element")
function search(ele:number,arr:number[]):boolean{
 for(let i=0;i<arr.length;i++){
    if(arr[i]===ele){
        return true;
    }
 }
 return false;
}
let arr:number[]=[1,2,3,4,5];
console.log(search(2,arr));
console.log(search(20,arr));


//Functions takes array as parameter and returns array

console.log("****Functions takes array as parameter and returns array******")
let cap:string[]=[];
function capWords(arr:string[]):string[]

{
    
    for(let i=0;i<arr.length;i++)
        {
            cap[i]=arr[i].toUpperCase();
        }
    for(let i=0;i<cap.length;i++){
    console.log(cap[i])
    }
    return cap;

}



let words:string[]=["amani", "kani", "charan"]
console.log(capWords(words));

