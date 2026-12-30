
const hobbies=["Reading", "Football", "Coding", "Music", "Gaming"];
console.log(hobbies[0]);

console.log(hobbies.length);

hobbies.push("Photography");
console.log(hobbies);

hobbies.pop();
console.log(hobbies);

hobbies[1]="Basketball"
console.log(hobbies);

for(i=1; i<=10; i++){
    console.log(i);
}

const number=10;
for(i=1; i<=12;i++){
    console.log(number + "x" + i + "=" + (number * i));
}

for(const hobby of hobbies){
    console.log("I enjoy", hobby);
}

let countdown=5;
while(countdown>0){
    console.log(countdown);
    countdown--;
}

console.log("Go !");

const numbers=[10, 20, 30, 40, 50];
let total=0;

for(const number of numbers){
    total+=number;
}

console.log("Total:", total);

