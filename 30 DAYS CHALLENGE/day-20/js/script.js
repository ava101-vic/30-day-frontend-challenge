//Display Welcome Message
console.log("Hello, JavaScript");

//Create Variables about myself
const name="Victor";
const age=19;
const department="Computer Science";
const institution="Air Force Institute of Technology";
const isStudent=true;

console.log(name);
console.log(age);
console.log(department);
console.log(institution);
console.log(isStudent);

//Create Variables of different datatypes
const hobby="Programming";
const numberOfProjects=3;
const enjoysCoding=true;

//Check the dat using typeof
console.log(typeof hobby);
console.log(typeof numberOfProjects);
console.log(typeof enjoysCoding);

//Combine text and vriables using a template literal
const message=`My name is ${name}. I am ${age} years old, and i study ${department} in ${institution}.`;
console.log(message);

//Perform Arithmetic Calculations
const currentYear=2026;
const birthYear= currentYear - age;

console.log("Addition:", 10+5);
console.log("Subtraction:", 10-5);
console.log("Multiplication:", 10*5);
console.log("Division:", 10/5);
console.log("Remainder:", 10%3);

console.log(`My estimated birth year is ${birthYear}.`);



