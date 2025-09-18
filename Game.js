const prompt = require('prompt-sync')();

console.log("Please select a mode -\n\t 1 for Max Mode \n\t 2 for Strike Out Mode");
const mode = prompt("Enter 1 or 2: ");

if (mode === "1") {
    console.log("You selected Max Mode: Answer 20 questions. For each correct answer, you earn 10 points. Every wrong answer deducts 5 points.");

} else if (mode === "2") {
    console.log("You selected Strike Out Mode: You can play as long as you can, but you only have 3 lives. Each wrong answer costs you a life. The game is over after 3 wrong answers.");

} else {
    console.log("Invalid selection. Please restart and choose 1 or 2.");
}
console.log("Get ready!");
prompt("Press Enter to start the game...");

if (mode === "1") {
    
    let score = 0;
    for (let i = 1; i <= 20; i++) {
        const num1 = Math.floor(Math.random() * 10) + 1;
        const num2 = Math.floor(Math.random() * 10) + 1;
        const operators = ['+', '-', '*'];
        const operator = operators[Math.floor(Math.random() * operators.length)];
        let correctAnswer;
        if (operator === '+') correctAnswer = num1 + num2;
        if (operator === '-') correctAnswer = num1 - num2;
        if (operator === '*') correctAnswer = num1 * num2;

        const userAnswer = prompt(`Question ${i}: What is ${num1} ${operator} ${num2}? `);
        if (parseInt(userAnswer) === correctAnswer) {
            console.log("Correct!");
            score += 10;
        } else {
            console.log(`Wrong! The correct answer was ${correctAnswer}.`);
            score -= 5;
        }
    }
    console.log(`Game over! Your final score is: ${score}`);
}

if (mode === "2") {
    
    let lives = 3;
    let score = 0;
    let questionNumber = 1;
    while (lives > 0) {
        const num1 = Math.floor(Math.random() * 10) + 1;
        const num2 = Math.floor(Math.random() * 10) + 1;
        const operators = ['+', '-', '*'];
        const operator = operators[Math.floor(Math.random() * operators.length)];
        let correctAnswer;
        if (operator === '+') correctAnswer = num1 + num2;
        if (operator === '-') correctAnswer = num1 - num2;
        if (operator === '*') correctAnswer = num1 * num2;

        const userAnswer = prompt(`Question ${questionNumber}: What is ${num1} ${operator} ${num2}? `);
        if (parseInt(userAnswer) === correctAnswer) {
            console.log("Correct!");
            score += 10;
        } else {
            console.log(`Wrong! The correct answer was ${correctAnswer}.`);
            lives -= 1;
            console.log(`Lives remaining: ${lives}`);
        }
        questionNumber++;
    }
    console.log(`Game over! Your final score is: ${score}`);
}