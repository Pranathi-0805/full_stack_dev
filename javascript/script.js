/* //type-1 var
var name ="Pranathi"
console.log(name);

//problems with var
//1.
var name ="Pranathi"
console.log(name);
var name ="Pranathi"
console.log(name);

//2.
name = "Shivannagari"
console.log(name);

//type-2 let
let country="india";
console.log(country);

//let country="india"
country="US";
console.log(country)

//type-3 constant
const age=25;
console.log(age);

//datatypes 
//type-1 number
let a = 10;
console.log(a,typeof a);
b = 20.5;
console.log(b,typeof b);
//b = 99.99;
//console.log(b,typeof b);


//type-2 string
c = "Pranathi Shivannagari";
console.log(c,typeof c);
//type-3 boolean
console.log(typeof true);
console.log(typeof false);
//type-4 undifined
let job = undefined;
console.log(typeof job);

const n=null
console.log(typeof n);

//operators
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(2 ** 2);

//comparision operator
console.log(a > b);
console.log(a < b);
console.log(10 > 10);
console.log(10 < 10);
console.log(10 <= 10);
console.log(10 >= 10);
console.log(10 == 10);
console.log(a <= b);
console.log(a >= b);

//taking value from the user
const x = prompt("Enter x value:");//by default it take stype is string
console.log(x,typeof x);
//to get the type is number
const y = Number(prompt("Enter y value:"));
console.log(y,typeof y);
//or the another type to get the type as number
const z = +(prompt("Enter the z value"));
console.log(z,typeof z);*/



/*
//Asignment operator(==)(===)
console.log(10 == 10);
console.log(10 == "10");
console.log(10 === "10");
console.log(+"20" === 20); 
console.log(true === "true");
console.log(false == "false");
console.log(true == 1);
console.log(true === 1);
console.log("25" == 2 + "5");
console.log("25" == 2 + 5);
console.log(25 + "25");
console.log(25 - "25");
console.log(25 * "25");
*/

/*
//increment and decrement operator
let x = +(prompt("Enter the x value"));
console.log("current x value:",x);
x++;
x--;
console.log(" x value afer icrementing:",x);
//if you want to increment x by use this way
//x= x + 2{0R} x = 5 + 2 {OR}
x += 2;
console.log("current x value:",x);
*/


/*
//Logical operators
// and(&&)  or(||)
//true value:- 0,""
//false values empty string,undifined,empty,Null,NaN

console.log(true && true);//t
console.log(true && false);//f
console.log(1 && 0);//0
console.log(0 && "")//0
console.log(1 || 0);//1
console.log(0 || "");//""(no value like no output or empty)
console.log(10 && 10);
console.log(10 && 0);
console.log(0 && true);
console.log(false && true);
console.log(20 && "india");
console.log("" || 20);
console.log("a" || 0);
console.log(true || false);
console.log(false || 0);
console.log(20 && "10" == "10");
console.log(20 && "10" == "");
*/

/*
//not operator
// (!=)and(!==)
console.log(10 != "10");//t-f
console.log(10 !== "10");//f-t
console.log("string" != 30);
console.log(true != 1);
console.log(false !== 0);
console.log(true !== 1);
*/

/*
//Conditional statements
const n = +prompt("enter a number");
if (n > 0){
    console.log("n is positive no");
}else{
    console.log("n is negative number");
}
*/

/*
//\* Ternary Operator _\*\ES6
//The ternary operator is a simplified conditional operator like if/else
//\* Syntax:condition ? <expression if true> : <expression if false></expression>
const result = n > 0 ? "positive number" : "negative number";
console.log(result);
*/

//loops
//1.for loop
//2.while loop
//3.do while loop
//4.for in loop
//5.for of loop
//6.for Each loop
/*
type-1 for loop examples
for (let i = 1;i <= 5; i++){
    console.log(i);
}

for (let i = 1;i <= 10; i++){
    if (i % 2==0){
        console.log("Even Number:",i);
    }
}


for (let i = 1;i <= 10; i++){
    if (i % 2!=0){
        console.log("Odd Number:",i);
    }
}

let sum=0;
for(let i = 1; i<=10; i++){
    sum+=i;
}
console.log(sum);
*/


/*
//type-2 while loop
let i = 0;
while (i <= 10){
    console.log(i);
    i++;
}

let j = 10;
while (j <= 20){
    if(j % 2==0){
       console.log("Even Numbers",j)  
    }
    j++;
}

//sum of n numbers
const n = +prompt("Enter n value");
let sum= 0;
let p = 0;
while (p <= n){
    sum += p;
    p++;
}
console.log(sum);
*/

/*
//type-3 do while loop
let a = 0;
do {
    console.log("do while loop",a);
    a++;
}while(j <= 10);
*/


/*
//FUNCTIONS
//type-1 function declaration
// Function Declaration Without Parameters
function Message(){
    console.log("hello everyone!! this is pranathi");
}
Message();
Message();

//   Function Declaration With Parameters
function greetings(name){
    console.log("hello",name);// here no need to take any variable to declare because there is is no return value if we take return value here the out put will be "undefined"
}
greetings("pranathi");

//Function Declaration With two Parameters
function addition(a, b){
    const sum = a+b;
    return sum;
}
 const result=addition(6, 7);// we have to take variable for defining the returm value 
 console.log(result);


//taking defaut value always the default value should be given at the last only
 function addition(a, b=4){
    const sum = a+b;
    return sum;
}
 const result_1=addition(6, 7);
 console.log(result_1);
 const result_2=addition(6);
 console.log(result_2);

 //type-2 function expression
 const sub = function(a,b){
    return a - b
 };
 const s = sub(10,5);
 console.log(s);

 
//typr-3 arrow function
const mess = () => console.log("Hello!!!!");
mess();
*/


/*
//IIFE(immediately Invoked Function Expression)
// An IIFE is a function that is defined and executed immediately

(function () {   //the function is written inside the paranthesis
    console.log("this is IIFE function");
})(); //without parameters or arguments


(function (name){
    console.log("welcome",name)
})("Pranathi"); //with parameters or arguments


(function (a, b) {
     console.log(a+b);
})(6,7);
*/



/*
//**CALLBACK FUNCTION is a function that is passed as an argument to another function and executed later.
// A function can accept another function as a parameter.
// Callback allow one function to call another at a later time.
// A Callback function can execute after another function is finished.

const greetings = function(name,callbackFn){
    console.log("hello",name);
    callbackFn(); // calling callbackFn
}
const message = () => console.log("How Are You");
greetings("Pranathi",message);   


const calculator = (a,b,callbackFn) => {
    return callbackFn(a,b);
};
const add = (a,b) => a + b;
const sub = (a,b) => a - b;
const multi = (a,b) => a * b;
const div = (a,b) => a / b;
const result = calculator(5,7,add);
const result_1 = calculator(10,7,sub);
const result_2 = calculator(6,4,multi);
const result_3 = calculator(4,2,div);
console.log(result);
console.log(result_1);
console.log(result_2);
console.log(result_3);
//         (OR)
const calculator_1 = (q,r,callbackFn) => {
    return callbackFn(q,r);
};
const Add = (q,r) => q + r;
const res = calculator(45,67,Add);
console.log(res);

const calculator_2 = (q,r,callbackFn) => {
    return callbackFn(q,r);
};
const Sub = (q,r) => q - r;
const res_1 = calculator(45,67,Sub);
console.log(res_1);

const calculator_3 = (q,r,callbackFn) => {
    return callbackFn(q,r);
};
const Multi = (q,r) => q * r;
const res_3 = calculator(45,67,Multi);
console.log(res_3);

const calculator_4 = (q,r,callbackFn) => {
    return callbackFn(q,r);
};
const Div = (q,r) => q / r;
const res_4 = calculator(45,67,Div);
console.log(res_4);
*/


/*
//ARRAYS
//type-1 using []
const a = [10,20,30,40];
console.log(a[1]);
console.log(a[a.length -1]);
console.log(a[2]);
//modify the array by using index value
a[1] = "pranu";
console.log(a);
a[a.length -1] = true;
console.log(a);

//type-2 using constructor function
const languages = new Array();
console.log(languages); //output will be empty array
//to add elements
languages[0] = "hello";
console.log(languages); 
languages.push("python"); //last position
languages.unshift("Javascript"); //starting position
console.log(languages);
//to delete elements
console.log(languages.pop());//last position
console.log(languages.shift());//starting position
console.log(languages);

//to get substring from an array(we use slice)
const array = [10,20,30,40,50];
const newArray = array.slice(1, array.length);
console.log(newArray);
console.log(array.slice(1,3));
console.log(array.slice(2,4));

//(splice)will modify the original array
array.splice(3,4,"hii" ,"everyone");// to add elements
console.log(array);
array.splice(3,1, undefined);// to delete the elements
console.log(array);
console.log(array.length);// to know the length of the array
const array = [10,20,30,20,10];
console.log(array[array.length -1]);
array[3]=30;
console.log(array);
*/

/*
//Another METHODS
const array = new Array();
console.log(array);
console.log(array.length);
array.push("pranu");
console.log(array);
array.unshift(56);
console.log(array);
array.pop();
console.log(array);
array.shift();
console.log(array);


let languages = ["python","javascript","java","python","javascript","c"];
console.log(languages.indexOf("javascript"));
console.log(languages.lastIndexOf("javascript"))
if(languages.includes("ejs")){
    console.log("Index Position",languages.indexOf("ejs"));
}else{
    console.log("ejs is not present");
}
console.log(languages.includes("c++"));
console.log(languages.indexOf("c++"));

languages = languages.concat(["go","c++"]);
console.log(languages);
console.log(languages.join("  "));
console.log(languages.join("/"));
console.log(languages.join(";;:"));
console.log(languages.sort());
console.log(languages.reverse());
console.log(languages.sort().reverse());
*/
/*
const array = [10,20,30,40];
for (let i = 0; i < array.length; i++){
    console.log(`${array[i]} present at index position ${i}`);
    document.writeln(`${array[i]} present at index position ${i} <br>`); //another way to execute the code
}
*/

/*
// for-in LOOP
console.log("for in");
for(const i in array) {
    document.writeln(`${array[i]} present at index position ${i} <br>`)
}
// for-of LOOP
for (const i of array){
    document.writeln(i,"<br>");
}
const lang = ["python","JS"];
for(const element in lang){ // it fives the index values
    document.writeln(`${element} <br>`);
}
for(const element of lang){ // it gives the elements from the array
    document.writeln(`${element} <br>`);
}
//forEach LOOP
const num = [10,20,30,40];
num.forEach((element, index) => {
    console.log(element * 2);
    document.writeln(`${element} at index position ${index}<br>`);
});
*/

/*
//map()METHOD
const num1 = [10,20,30,40];
const newNew = num1.map((element) => element * element);
console.log(newNew);
//without using map function
const emptArr = [];
num1.forEach((element) => {
    emptArr.push(element * element);
});
console.log(emptArr);
//filter() METHOD
const filterArr = num1.filter((element) => element > 30);
console.log(filterArr);
//reduce()METHOD
const result = num1.reduce((acc, curr, i, num) => acc + curr);
console.log(result);
*/


/*
//OBJECTS
const student = {
    firstname: "Pranathi",
    lastname: "Shivannagari",
    dob: 2005,
    address: {
        town: "Lingampet",
        city: "kamareddy",
    },
    friends:["pranu","Sai","rishi","tharu"],
    greeting : function(){
        console.log("Welcome to objects methods",this.firstname);
    },
    //latest way of method
    calcAge() {
        return 2025 - this.dob;
    },
};
student.greeting();
console.log(student.calcAge());
//Accessing the object properties we have to ways
// 1.Dot Notation(recommended)mostly used
console.log(student.firstname);
// 2.Bracket Notation(For Dynamic Keys)
console.log(student["lastname"]);
console.log(student.address.city);
console.log(student.friends[student.friends.length -1]);
console.log(student.friends[1]);
//modifying object   
student.dob = 2004;
console.log(student);
//adding property 
student["job"] = "SD";
console.log(student);
// deleting property
delete student.job;
console.log(student);
// we create functions inside objects are called as object methods and use function expressions 
*/

/*
// SET:: A SET is collection og elements (just like array) with unique values

const a = {};
console.log(a);
console.log(typeof a);

//to create set we have to use constructor
const element = new Set();
//to add elements
element.add(10);
element.add(20);
element.add(40);
element.add(10);
element.add(20);
console.log(element);
//to delete elements
element.delete(20);
console.log(element);
//to check if the given element is present or not we use has
console.log(element.has(34));
console.log(element.has(10));
//to know how many elements present 
console.log(element.size);
//to remove all the property we have to use
element.clear();
console.log(element);
*/

/*
//DOM(Document Object Model)
//giving title name for html page
document.title = "DOM Operation";
document.body.style.backgroundColor = "#8B8BAE"
const main = document.getElementById("main");
console.log(main);
main.style.backgroundColor = "white";
main.style.textAlign = "center";

const lang = document.getElementsByClassName("lang");
console.log(lang);
lang[0].style.backgroundColor = "#80727B";
for (const i of lang) {
    i.style.backgroundColor = "#80727B";
}
Array.from(lang).forEach((ele) => {
    ele.style.textTransform = "uppercase";
});

const h4Element = document.getElementsByTagName("h4");
console.log(h4Element);
h4Element[1].style.backgroundColor = "grey";
for (const i of h4Element) {
    i.style.backgroundColor = "grey";
}
const ulElement = document.querySelector("ul");
console.log(ulElement);
ulElement.style.listStyle = "none";
for(let i of ulElement){
    i.style.listStyle = "none";
}


const main = document.getElementById("main");
main.style.textAlign = "center";
main.style.fontSize = "23px";
main.style.backgroundColor = "#56789A";
const main1 = document.getElementById("main1");
main1.style.textAlign = "center";
main1.style.fontSize = "23px";
main1.style.backgroundColor = "#56789A";
const fe = document.getElementById("fe");
console.log(fe);
fe.firstElementChild.style.backgroundColor = "aqua";
fe.lastElementChild.style.backgroundColor = "grey";
be.firstElementChild.style.backgroundColor = "#8B8BAE";
be.lastElementChild.style.backgroundColor = "#80727B";
const html = document.querySelector(".h");
html.nextElementSibling.style.backgroundColor = "#76794A";
const python = document.querySelector(".py");
python.nextElementSibling.style.backgroundColor = "violet";
python.parentElement.style.backgroundColor = "red";
const css = document.querySelector(".c");
css.parentElement.style.backgroundColor = "chocolate";
const children = be.children;
console.log(children);
for(const ele of children){
    ele.style.fontSize = "30px";
}

const child = fe.children;
console.log(child);
for(const ele of child){
    ele.style.fontSize = "30px";
}

//adding content from javascript to html elements
const h1 = document.getElementById("main");
console.log(h1);
h1.textContent = "Hello Everyone!!!";
const p = document.querySelector("p");
p.textContent = "This Is Pranathi Shivannagari";
const h2 = document.querySelector("h2");
h2.innerHTML = "<i>This Is h2 Tag</i>";

const h3 = document.querySelector("h3");
h3.innerText = "<span>this is h3</span>";
console.log(h3.innerText);
*/


/*
//creating the HTML elements using javascript
//to create element
const h1 = document.createElement("h1");
console.log(h1);
//set attributes
h1.setAttribute("class","main");
console.log(h1);
h1.style.fontSize = "50px";
//adding content
h1.textContent = "Welcome to JS";
//to insert the text on the document
document.body.append(h1);

//adding image
const img = document.createElement("img");
console.log(img);
img.setAttribute("src","nature1.jpeg","alt","Nature");
document.body.append(img);
const container = document.querySelector(".container");
container.prepend(img);
*/


/*
//events
const btn = document.getElementById("btn");
console.log(btn);
function btnEvent () {
    document.body.style.backgroundColor = "#80727B";
    btn.style.backgroundColor = "chocolate";
    btn.textContent = "😎"
}
btn.addEventListener("click",btnEvent);
btn.addEventListener("dblclick", () => {
    btn.textContent = "👍✌️";
});

const span = document.querySelector("span");
console.log(span);
span.addEventListener("mouseover",(event) => {
   event.target.style.backgroundColor = "#78985B";
   span.style.fontSize = "30px";
   console.log(event);
   span.textContent = "JS";
});

span.addEventListener("mouseout",(event) => {
    event.target.textContent = "JavaScript";
});

const key = document.querySelector("#key");
console.log(key);
key.addEventListener("keyup",(event) => {
    event.target.style.backgroundColor = "#8999AB";
    event.target.textContent = `the key you entered is ${event.key}`;
    console.log(event.target);
});
key.addEventListener("keydown",(event) => {
    event.target.style.backgroundColor = "#CE8794";
    event.target.textContent = `the key you entered is ${event.key}`;
    console.log(event.target);
});

const input = document.querySelector(".input");
const inputBtn = document.getElementById("inputbutton");
inputBtn.addEventListener("click", () => {
    console.log(input.value);
});

input.addEventListener("input", () => { 
    console.log(input.value);
});
*/


/*
const value = document.querySelector(".value");
const incre = document.getElementById("in");
const reset = document.getElementById("res");
const decre = document.getElementById("dec");
let count = 0;
incre.addEventListener("click", () => {
    count ++;
    value.textContent = count
});
reset.addEventListener("click", () =>{
    count =0;
    value.textContent = count
});
decre.addEventListener("click", () => {
    count --;
    value.textContent = count
});
*/


/*
// Destructuring:- Destructuring is a way of unpacking values from an array or objects into seperate variables
let num = [10,20,30,40]
//storing array elements into variables without destructuring
const a = num[0];
const b = num[1];
const c = num[2];
const d = num[num.length -1]; //or num.at(-1)
console.log(a);
console.log(b);
console.log(c);
console.log(d);
// [] = to perform array destructuring
const [p,q,r,s] = num;
console.log(p);
console.log(q);
console.log(r);
console.log(s); 
//skip values
// to skip any values we have to use (,)
const[x, , ,z] = num;
console.log(x);
//console.log(y);
console.log(z);

const array = ["js","java","python"];
const [,java,py] = array;
console.log(java);
console.log(py);

//swap the values of 2 values without help of 3rd variable
// 1.with 3rd variable
let a1 = 10;
let b1 = 20;
let temp = b1;
b1 = a1;
a1 = temp;
console.log(a1);
console.log(b1);
//with destructuring
let a2 =10;
let b2 = 20;
[b2, a2] = [a2, b2];
console.log(a2);
console.log(b2);

//nested destructuring
const lang = ["html","css",["js","python"]];
const [ht, ,[, python]] = lang;
console.log(ht);
console.log(python); 

const n = ["CSE","ECE",["MEC","IT"],"AI"];
const [cse, ,[, it],ai] = n;
console.log(cse);
console.log(it);
console.log(ai);

const student = {
    firstName : "Pranathi",
    lastName : "Shivannagari",
    isMarried : false,
    job : false
};

//destructuring of objects
const {firstName,isMarried,job} = student;
console.log(firstName);
console.log(isMarried);
console.log(job);

//variables is different property name(key name)
 const {firstName: surname, lastName: name, isMarried:status, job:jobstatus} = student;
 console.log(surname, name,status,jobstatus);
 
 //using destructurong of objects for functions
 const fullName = (student) => {
    console.log(student.firstName+student["lastname"]);
 };
 fullName(student);

 const nameStudent = ({ firstName, lastName}) => {
    console.log(student.firstName + student["lastName"]);
    console.log(firstName + lastName);
 };
 nameStudent(student);

 const checkstatus = ({isMarried}) => {
    if (isMarried) {
        console.log("married");
    }else{
        console.log("Single");
    }
 };
 checkstatus(student);
 */

 /*
 //spread Operator
 // The spread Operator(...) in JavaScript allows you to unpack elements from an array or objects,and spread them into another array ,object,or function call.It can be used in various contexts. 

 const n1 = [10,20];
 console.log("n1 elements",n1);
 const n2 = ["pranathi",true];
 console.log("n2 elements",n2);
 //copying the existing elements into new array
 const newN1 = [...n1];
 console.log("copy of n1 array",newN1);
 //combining of multiple array
 const n = [...n1,...n1,...n2,...n2];
 console.log(n);
 //using spread for arguments
const display = (m, n) => {
    console.log(m, n);
};
display(...n);

const s = {
    firstName: "Pranathi",
    lastName: "Shivannagari",
    study: "Btech",
//old way
fullname: function () {
    console.log(this.firstName + this.lastName);
},
//new way
name () {
    console.log(this.firstName + this.lastName);
},};
s.fullname();
s.name()

//copy object
const student = {...s};
console.log(student);
//rest is used tocollect the multiple values into an array
const languages = ["python","js","java","c++"];
console.log(languages);

const [py,js,...c] = languages;
console.log(py);
console.log(js);
console.log(c);
*/