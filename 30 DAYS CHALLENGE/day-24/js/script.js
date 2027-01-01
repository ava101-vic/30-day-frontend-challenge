const heading= document.querySelector("h1");
const list= document.querySelector("ul");

console.log(heading);
console.log(list);

heading.textContent="DOM manipulation is working";

heading.style.color="teal";
heading.style.backgroundColor="lightyellow";
heading.style.fontSize="30px";

//heading.classList.add("hightlight);


heading.classList.toggle("highlight");
console.log(heading.classList.contains("highlight"));

heading.classList.remove("highlight");
console.log(heading.classList.contains("highlight"));

heading.classList.add("highlight");

const image=document.querySelector("img");
image.setAttribute("src", "https://picsum.photos/300/200");

image.setAttribute("alt", "A beautiful random picture");
console.log(image.getAttribute("src"));

const newItem= document.createElement("li");
newItem.textContent="This item was created with Javascript";

list.appendChild(newItem);

const moodButton = document.querySelector("button");
moodButton.textContent="I am feeling happy!";

moodButton.style.backgroundColor="lightgreen";
moodButton.style.color="black";