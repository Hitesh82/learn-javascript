// Basic Syntax
function hitesh() {
    console.log("Hello");
}

hitesh();

//Function with Parameters
function greet(name) {
    console.log("Hello " + name);
}

greet("Hitesh");

//Function with Return Value

function add(a, b) {
    return a + b;
}

const result = add(5, 3);
console.log(result);

const abc = add(10, 3);
console.log(abc);

// Function Expression
// Function stored inside a variable.

const multiply = function (a = 5, b) {
    return a * b;
};

console.log(multiply(2, 4));
console.log(multiply(5, 4));

// Arrow Function
const square = (num) => {
    return num * num;
};

console.log(square(5));

// Anonymous Function

setTimeout(function () {
    console.log("Executed");
}, 1000);

// Callback Function
function processUser(name, callback) {
    callback(name);
}

function hi() {
    2;
}

// Immediately Invoked Function Expression (IIFE)

(function () {
    console.log("IIFE executed");
})();

// Default Parameters

function greet(name = "Guest") {
    console.log("Hello " + name);
}

greet();

// Rest Parameters

function sum(...numbers) {
    return numbers.reduce((a, b) => a + b);
}

console.log(sum(1, 2, 3, 4));
