let n1:number=100,n2:number=20;


console.log("********Arithmatic Operators*********");

console.log(n1+n2);//120
console.log(n1-n2);//80
console.log(n1*n2);//2000
console.log(n1/n2);//5
console.log(n1%n2);//0
n1=10,n2=2;
console.log(n1**n2);////gives Exponential Value 10*10=100



console.log("**********Assignment Operators********")
let a=10,b=2;

console.log(a+=b); //a=a+b=12;
console.log(a-=b); //a=a-b=10;
console.log(a*=b);  //a=a*b=10*2=20
console.log(a/=b);  //a=a/b=20/2=10;
console.log(a%=b);  //a=a%b=10%2=0;


console.log("*******Relational Operators******")
a=10,b=2
console.log(a>b)    //true
console.log(a<b)        //false
console.log(a>=b)   //true
console.log(a<=b)   //false
console.log(a==b) //false
console.log(a!=b) //true

console.log("************NOTE*********")

let num:any=10; //number type
let mun:any="10"; //string type

console.log(num==mun);//true (only compares values)
console.log(num===mun); //false (compare values and the type of values also)




console.log("*****Logical Operators******")
let b1:boolean=true,b2:boolean=false;

console.log(b1&&b2) //false
console.log(b1 || b2) //true
console.log(!b1 , !b2) //false and //true


console.log("**********Incremental and Decremental")

let x:number=10;

let res=x++; //x=x+1
console.log("Post Incremental",x, res);
x=10;
res=++x;
console.log("Pre Inremental",x, res);
x=10;
res=x--;
console.log("Post Decremental",x, res);
x=10;
res=--x;
console.log("Pre Deremental",x, res);


console.log("********** Ternary Operator******")

let age=25;
let result:string=(age>=18)?"eligible":"Not Eligible";
console.log(result);

