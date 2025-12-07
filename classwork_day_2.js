const dealerName = "Karibu James";
const location = "arua";
const Product = "Burger";
const message = "Dealer: " + dealerName +  " | Location: " + location  +  " | product: " + Product;
console.log(message)


//template lituare
console.log(`Dealer: ${dealerName} | Location: ${location} | product: ${Product} `);


//checking and data type conversion
let value = "476";
let  time = 333;

//checking type 
console.log(typeof value);


//conversation
console.log(Number(value));
console.log(typeof Number(value));

//string method challenge 
let greeting = "welcome back from karibu program";
 
//triming
greeting = greeting.trim();

//uppercase
const upper = greeting.toUpperCase();
console.log(upper);

//lowercase
const lower = greeting.toLowerCase();
console.log(lower);

//check if word exist
const hasword = greeting.includes("world");
console.log(hasword);

//replace 
const Replace = greeting.replace("karibu","KGL");
console.log(Replace)

//split into array
const words = greeting.split(" ");
console.log(words)

//KARIBU PROJECT REAL WORLD EXPRIENCE
