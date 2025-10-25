for (let i = 1; i <= 10; i++) {
  console.log(i);
}

function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log(sumArray([1, 2, 3, 4, 5]));

function findLargest(arr) {
  return Math.max(...arr);
}
console.log(findLargest([10, 5, 8, 22, 3]));

function isEvenOrOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log(isEvenOrOdd(7));

function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("hello"));

const a = [1, 2];
const b = [3, 4];
const merged = [...a, ...b];
console.log(merged);

const numbers = [1, 2, 3, 4, 5, 6];
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers);

const name = "Alice";
const msg = `Hello ${name}, welcome!`;
console.log(msg);

const greet = name => `Hello, ${name}`;
console.log(greet("Bob"));
