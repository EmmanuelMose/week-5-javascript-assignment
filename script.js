
// Variables & Conditionals

let number = 10;
const userName = "Emmanuel";

if (number > 5) {
  console.log("The number is greater than 5");
} else {
  console.log("The number is 5 or less");
}


// Custom Functions


// Greet a user
function greetUser(name) {
  return "Hello, " + name + "!";
}

//Square a number
function square(num) {
  return num * num;
}

console.log(greetUser(userName));
console.log("Square of 4 is:", square(4));


// Part 3: Loop Examples


// Loop 1: For loop (print numbers 1–5)
for (let i = 1; i <= 5; i++) {
  console.log("For loop number:", i);
}

// Loop 2: While loop (countdown)
let count = 3;
while (count > 0) {
  console.log("While loop countdown:", count);
  count--;
}


// Part 4: DOM Interactions


// 1. Change text content when button is clicked
document.getElementById("btnChange").addEventListener("click", function () {
  document.getElementById("message").textContent =
    greetUser(userName) + " Welcome to DOM manipulation!";
});

// 2. Generate a list of items dynamically
document.getElementById("btnList").addEventListener("click", function () {
  const itemList = document.getElementById("itemList");
  itemList.innerHTML = ""; // Clear list before generating new items

  let fruits = ["Apple", "Banana", "Cherry", "Date"];
  for (let fruit of fruits) {
    let li = document.createElement("li");
    li.textContent = fruit;
    itemList.appendChild(li);
  }
});

// 3. Change background color of the page after 3 seconds
setTimeout(() => {
  document.body.style.backgroundColor = "#e0f7fa";
}, 3000);
