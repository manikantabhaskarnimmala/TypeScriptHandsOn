//Tuple: It is a fixed length of array where each element has a specific type.

/*
* It helps in storing multiple fields of different datatypes together.
* Indexing starts from zero.
*/

//Example: Tuple with 3 values

let person:[string, number, string]=["Mani", 123, "nimmala"];

//for accessing use indexing
console.log(person[0]); // Mani
console.log(person[1]); // 123
console.log(person[2]); //nimmala

//directly we can print the tuple

console.log(person);


let detailsData :[number, string, boolean, any]=[2509,"manikanta",true,"waiting for allocation"];
console.log(detailsData)


//Accessing trational for loop
for(let i=0;i<detailsData.length;i++){
    console.log(detailsData[i]);
}


// Accessing using "for.....in" loop
console.log("***Accessing using for.....in loop*********")
for(let i in detailsData){
console.log(detailsData[i]);
}

//Accessing using "***for.....of****" loop
console.log("***for.....of****")
for(let values of detailsData){
    console.log(values);
}


//Example: Tuple with String (Array of Tuple)
console.log("******Tuple with Arrray*******")
let students:[number, string][]=[[1,"mani"], [2, "kiran"], [3,"Charan"]];

console.log(students);

console.log(students.length);

//to retrive the data

console.log(students[1]);

//to retrive the values form the students[1]

let tp=students[1];
console.log(tp);
console.log(tp[0]); //102
console.log(tp[1]); //Kiran

let tp1=students[0];
console.log(tp1);
console.log(tp1[0]);
console.log(tp1[1]);


