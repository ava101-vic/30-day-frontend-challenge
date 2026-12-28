let balance=100;

balance+=50;
console.log(balance);

balance++;
console.log(balance);


const ageInput=prompt("Enter your age");
if(ageInput===null || ageInput.trim() ==="" || !Number.isFinite(Number(ageInput))){
    cpnsole.log("Please enter a valid age");
} else{
    const age=Number(ageInput);

    if(age<0){
        console.log("Age can not be negative");
    } else if(age>=18){
        console.log("You can vote");
    }else {
        console,log("You are too young to vote");
    }
}



const score=Number(prompt("Enter your Examination score"));
if(score<0 || score>100 || !Number.isFinite(score)){
    console.log("Invalid Score. Enter a score between 0 and 100.");
} else if(score>=70){
    console.log("Grade A");
} else if(score>=60){
    console.log("Grade B");
} else if(score>=50){
    console.log("Grade C");
} else if(score>=45){
    console.log("Grade D");
} else{
    console.log("Grade F");
}

// AND operator
const username="Victor";
const password="12345";

const loginSuccessful = username ==="Victor" && password==="12345";
console.log("Login Successful:", loginSuccessful);

//OR operator
const day="Saturday";
const isWeekend = day==="Saturday" || day==="Sunday";
console.log("Is it Weekend?", isWeekend);

//NOT
const isStudent= true;
console.log("Is not a Student:", !isStudent);
