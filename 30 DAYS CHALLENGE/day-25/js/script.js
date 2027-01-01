let count=0;

const display= document.querySelector("#display");


const addButton= document.querySelector("#addButton");

const subtractButton= document.querySelector("#subtractButton");

const resetButton= document.querySelector("#resetButton");

const nameInput = document.querySelector("#nameInput");

const namePreview = document.querySelector("#namePreview");

const signupForm = document.querySelector("#signupForm");

const signupName = document.querySelector("#signupName");

const signupEmail = document.querySelector("#signupEmail");

const formMessage = document.querySelector("#formMessage");

function addOne(){
    count++;
    display.textContent= count;
}

function subtractOne(){
    count--;
    display.textContent= count;
}

function resetCount(){
    count=0;
    display.textContent= count;
}

addButton.addEventListener("click", addOne);

subtractButton.addEventListener("click", subtractOne);

resetButton.addEventListener("click", resetCount);

nameInput.addEventListener("input", function(){
    namePreview.textContent ="Hello," + nameInput.value + "!";
});

signupForm.addEventListener("submit", function(event){
    event.preventDefault();

    console.log("Form submitted without reloading!");

    const name= signupName.value;
    const email = signupEmail.value;

    if (name.trim() ==="" || !email.includes("@")){
        formMessage.textContent = "Please enter your name and a valid email.";
        formMessage.className = "error";
    } else{
        formMessage.textContent = "Thanks," + name + "!You are signed up.";
        formMessage.className="success";

        signupForm.reset();
    }
});

