// Import the chalk module
const chalk = require('chalk');

// 1. Print two messages in different colors
console.log(chalk.blue("Hello, World!"));
console.log(chalk.yellow("Learning Chalk is fun!"));

console.log(); // Add spacing

// 2. Print two messages with background colors
console.log(chalk.black.bgYellow("Warning! Proceed with caution."));
console.log(chalk.white.bgRed("Error! Something went wrong."));

console.log(); // Add spacing

// 3. Print two messages with multiple colors in the same console output
console.log(chalk.green("Success:") + " " + chalk.white("Operation completed!"));
console.log(chalk.cyan("Loading...") + " " + chalk.magenta("Please wait"));

console.log(); // Add spacing

// 4. Define custom themes for consistent styling
const themes = {
    error: chalk.bold.red,
    warning: chalk.bold.keyword('orange'),
    success: chalk.bold.green
};

// 5. Use these themes to print messages
console.log(themes.error("Error: Unable to connect to the server!"));
console.log(themes.warning("Warning: Low disk space!"));
console.log(themes.success("Success: Data saved successfully!"));

console.log(); // Add spacing

// Bonus Task: Experiment with additional effects
console.log(chalk.underline.italic.blue("Bonus: Underlined and italic blue text"));
console.log(chalk.strikethrough.red("Bonus: Strikethrough red text"));

// Using RGB colors
console.log(chalk.rgb(255, 136, 0)("Bonus: Orange text using RGB"));

// Using HEX colors
console.log(chalk.hex('#FF69B4')("Bonus: Pink text using HEX color"));

// Combining multiple effects
console.log(chalk.bold.underline.bgBlue.white("Bonus: Bold, underlined white text on blue background"));
