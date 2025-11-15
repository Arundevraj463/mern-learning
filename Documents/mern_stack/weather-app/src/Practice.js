// ARROW FUNCTIONS
console.log("=== ARROW FUNCTIONS ===");

// Before: Regular function
function add(a, b) {
  return a + b;
}
console.log("Regular add(2,3):", add(2, 3)); // 5

// After: Arrow function
const addArrow = (a, b) => a + b;
console.log("Arrow addArrow(2,3):", addArrow(2, 3)); // 5

// ======================================
// DESTRUCTURING
console.log("\n=== DESTRUCTURING ===");

const person = {
  name: "Devanathan",
  age: 25,
  city: "Puducherry"
};

// Without destructuring
const name1 = person.name;
const age1 = person.age;
console.log("Without:", name1, age1);

// With destructuring ⭐
const { name, age, city } = person;
console.log("With destructuring:", name, age, city); // Devanathan 25 Puducherry

// ======================================
// SPREAD OPERATOR
console.log("\n=== SPREAD OPERATOR ===");

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Without spread
const combined1 = [arr1, arr2]; // [[1,2,3], [4,5,6]]
console.log("Without spread:", combined1);

// With spread ⭐
const combined2 = [...arr1, ...arr2]; // [1,2,3,4,5,6]
console.log("With spread:", combined2);

// Also works with objects
const user = { name: "Dev", skill: "Full-stack" };
const updatedUser = { ...user, age: 25 }; // Add age property
console.log("Updated user:", updatedUser); // {name, skill, age}