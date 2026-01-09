
const chalk = require("chalk");

// ================================
// TERMINAL STRING STYLING & LOGGING
// ================================

console.log(chalk.magenta.bold("==================================="));
console.log(chalk.magenta.bold(" TERMINAL STRING STYLING ASSIGNMENT "));
console.log(chalk.magenta.bold("==================================="));

// Basic logs
console.log(chalk.green("SUCCESS: Program started successfully"));
console.log(chalk.blue("INFO: Initializing application"));
console.log(chalk.yellow("WARNING: This is a sample warning"));
console.log(chalk.red("ERROR: This is a sample error"));

// Text styles
console.log(chalk.bold("This is bold text"));
console.log(chalk.underline("This is underlined text"));
console.log(chalk.italic("This is italic text"));
console.log(chalk.strikethrough("This text is crossed out"));

// Combined styles
console.log(chalk.bold.green("Bold and Green text"));
console.log(chalk.bold.red("Bold and Red text"));
console.log(chalk.underline.blue("Underlined Blue text"));

// Background colors
console.log(chalk.bgGreen.black("Black text on Green background"));
console.log(chalk.bgYellow.black("Black text on Yellow background"));
console.log(chalk.bgRed.white("White text on Red background"));
console.log(chalk.bgBlue.white("White text on Blue background"));

// Logging methods
console.info(chalk.cyan("INFO: System running normally"));
console.warn(chalk.yellow("WARNING: Disk space is getting low"));
console.error(chalk.red("ERROR: Unable to connect to database"));

// ================================
// FUNCTIONS WITH LOGGING
// ================================

function addNumbers(a, b) {
  console.log(chalk.blue(`INFO: Adding ${a} + ${b}`));
  console.log(chalk.green(`RESULT: ${a + b}`));
}

function subtractNumbers(a, b) {
  console.log(chalk.blue(`INFO: Subtracting ${a} - ${b}`));
  console.log(chalk.green(`RESULT: ${a - b}`));
}

function divideNumbers(a, b) {
  if (b === 0) {
    console.error(chalk.red("ERROR: Division by zero is not allowed"));
    return;
  }
  console.log(chalk.green(`RESULT: ${a} / ${b} = ${a / b}`));
}

// Function calls
addNumbers(10, 5);
subtractNumbers(20, 8);
divideNumbers(15, 3);
divideNumbers(10, 0);

// ================================
// LOOP WITH STYLED OUTPUT
// ================================

console.log(chalk.magenta.bold("\nCounting from 1 to 5:"));

for (let i = 1; i <= 5; i++) {
  console.log(chalk.green(`Count: ${i}`));
}

// ================================
// END OF PROGRAM
// ================================

console.log(chalk.magenta.bold("==================================="));
console.log(chalk.magenta.bold(" END OF TERMINAL STYLING PROGRAM "));
console.log(chalk.magenta.bold("==================================="));


