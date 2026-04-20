//Array Methods

let nums:number[]=[1,2,3,4,5];
//let fruits:string[]=["mango", "banana", "KIWI","orange", "Grapes"];

console.log("****To retrive elements****");
console.log(`numbers array: ${nums}`);
console.log(`String array: ${fruits}`);


console.log("*****Length of array*****")
console.log("number of elements",nums.length); //5
console.log("number of elements", fruits.length); // 3


//push(): Adds single or multiple elements to the end of an array.

//syntax : array.pop(ele1, ele2, ele3,.......eleN);
console.log("****PUSH method*****")
console.log(nums.push(5,6,7,8,9));
console.log("After adding :", nums) //[1,2,3,4,5,6,7,8,9]

//POP(): removes the last element from an array;
console.log("*****POP method")
fruits.pop();
console.log("After pop:",fruits.pop());
console.log("After POP:", fruits);

//Shift(): removes the first element from an array.
console.log("*****SHIFT()****")
let re=nums.shift();
console.log("removed element",re);
console.log("After Shift(): ", nums);


//Unshift(): add single/ nultiple element to the beginning of an array
console.log("*****UNSHIFT()******");
fruits.unshift("Avacado","POMO");
console.log("After Unshift :",fruits);



//concat()-combine 2 or more arrays
console.log("*****concat*****");
let combinedArray=nums.concat([10,11,12], [13,14],[15,16]);
console.log("combinedArray :",combinedArray);


//slice()- extracts a section of an array
//syntax: array.slice(start, end);
console.log("******Sliced Array******");
let val:string[]=["maikanta", "kiran", "charan", "sai", "bhanu" ];
let slicedArray=val.slice(3,5);
console.log(slicedArray);



//splice()-adds/removes elements form an array (from everywhere);

let numericals:number[]=[1,2,3,4,5,6,7,8,9];
console.log("*****SPLICE()")

//
let afterSpliceNumericals=numericals.splice(1,2);//here 1 represents start index and 2 represents no.of elements
console.log("after splicing : ", numericals);
console.log("removed elements : ", afterSpliceNumericals);

numericals.splice(1,0,10,11,12,13); // (from index 1 , 0 elemnts needs to remove and add 11,12,13)
console.log("after updation :", numericals);



//includes() - checks if an element is exists or nor and returns true or false.
//syntax - array.includes(searchElement);
console.log("*****includes()******")
let vowels:Array<string>=["a","e","i","o","u"];
let indexOfA=vowels.includes("a");
console.log(indexOfA); //true
console.log(vowels.includes('b')); //false


//toString() - converts array to string
//syntax array.toString();
console.log("*****toString()******")
let vowelString=vowels.toString();
console.log("coverted to string: ",vowelString);


