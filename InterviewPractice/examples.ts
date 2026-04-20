//Array's and Strings

// let names:string[] =["Manikanta", "kiran", "charan"];

// for(let value of names){
//     console.log(value);
// }


let values=(a:number, arr:number[]):boolean=>
{   
    for(let i=0;i<arr.length;i++){
        if(a===arr[i]){
            return true;
        }
    }

        return false;
}

let result:boolean =values(1, [1,2,3,4,5,6,7]);
console.log(result);

let uppCase =(names:string []):string [] =>{
    let result :string[] =[];
    for(let i in names){
        result[i]=names[i].toUpperCase();
    }
    return result;
}
console.log(uppCase(["Manikanta", "kiran", "charan"]));

let numbers:number []=[1,2,3,4,5,6];
let fruits: Array<string> =[];
fruits[0]="Banana";
fruits[1]='Kiwi';

//retrive the array's
console.log(`numbers are : ${numbers}`);
console.log(`fruites are : ${fruits}`);

//to get lengths
console.log("Length of numbers :"+numbers.length);
console.log("length of fruits :"+fruits.length);

//push() - adds single or multiple elements at the end

fruits.push("Orange","pomo");
console.log("after updating : "+ fruits);

//pop() - removes last element from the array
const lastfruit=fruits.pop();
console.log(lastfruit +" "+ fruits);

//shift() - removes first element from the array

let firstFruite =fruits.shift();
console.log(firstFruite);

//unshift() - adds single/multiple elements at the end
fruits.unshift("pomo", "banana");
console.log(fruits);

let groups:Array<string>=["mech", "it", "Cse", "ece"];
let slicedgroups=groups.slice(0,2);
console.log("sliced array :"+slicedgroups);
console.log("updated :"+ groups);

let remove=groups.splice(1,3, "eee","civil","mining");
console.log("removed elements are : "+ remove);
console.log("updated groups : "+ groups);




const reversre= (a:string):string =>{
    let rev:string="";
    for(let i=a.length-1;i>=0;i--){
        rev=rev+a[i];
    }
    return rev;
}

console.log(reversre("manikanta"));

const sort = (arr:number[]):number[] =>{
    for(let i=0;i<arr.length;i++){
        for(let j=0;j<arr.length-1;j++){
            if(arr[j]>arr[j+1]){
                let temp= arr[j];
                arr[j]=arr[j+1];
                arr[j+1]=temp;
            }
        }
        

    }
    return arr;
}

console.log(sort([1,55,22,66,22]));


