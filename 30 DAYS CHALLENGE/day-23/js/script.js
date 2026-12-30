function greet(name){
    console.log("Hello," + name + "!");
}

greet("Victor");
greet("John");

function add(a, b){
    return a+b;
}
const result= add(10, 20);
console.log("The sum is:", result);

function calculateDiscount(price, percent){
    return price-(price*percent)/100;
}
const discountedPrice = calculateDiscount(50000, 10);
console.log("Discounted price:", discountedPrice);

function isAdult(age){
    return age>=18;
}

const personAge=17;

if (isAdult(personAge)){
    console.log("You are an adult");
} else{
    console.log("You are not yet an adult");
}

const multiply= (a, b) => {
    return a*b;
};

console.log(multiply(10,5));

function greet(name ="friend"){
    console.log("Hello," + name + "!");
}

greet("Victor");
greet();

function testScope(){
    const message="This variable is inside the function.";

    console.log(message);
}

testScope();
console.log(message);