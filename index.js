// Import the boxen module
const boxen = require('boxen');

// Define the message and title
const message = "I am using my first external module!";
const title = "Hurray!!!";

// Display the message in three different box styles

// 1. Classic (default style)
console.log("Classic Box Style:");
console.log(boxen(message, {
    title: title,
    titleAlignment: 'center',
    padding: 1
}));

console.log("\n"); // Add spacing between boxes

// 2. SingleDouble (mixed single and double borders)
console.log("SingleDouble Box Style:");
console.log(boxen(message, {
    title: title,
    titleAlignment: 'center',
    padding: 1,
    borderStyle: 'singleDouble'
}));

console.log("\n"); // Add spacing between boxes

// 3. Round (rounded corners)
console.log("Round Box Style:");
console.log(boxen(message, {
    title: title,
    titleAlignment: 'center',
    padding: 1,
    borderStyle: 'round'
}));

console.log("\n"); // Add spacing

// Bonus: Display with background color
console.log("With Background Color:");
console.log(boxen(message, {
    title: title,
    titleAlignment: 'center',
    padding: 1,
    borderStyle: 'double',
    backgroundColor: 'blue',
    borderColor: 'yellow'
}));
