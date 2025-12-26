import * as readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';

const rl = readline.createInterface({ input, output });

// Welcome message
console.log("** Welcome to the Number Guessing Game! **\n\
I'm thinking of a number between 1 and 100.\n\
You only have a few chances to guess the correct number.\n");

let gameState = true;
let userBestScore = {
    "Easy": 0,
    "Medium": 0,
    "Hard": 0
}

while (gameState) {
    console.log("Please select the difficulty level:")
    console.log("1. Easy (10 chances)")
    console.log("2. Medium (5 chances)")
    console.log("3. Hard (3 chances)\n");

    let hiddenNumber = Math.floor(Math.random() * 100) + 1;
    let choice = Number(await rl.question("Enter your choice: "));
    let difficulty: string = "";
    let chances = 0;
    let attempts = 0;

    if (choice <= 0 || choice > 3 || !choice) {
        console.log("There's no choice for that");
        process.exit();
    } else if (choice === 1) {
        chances = 10;
        difficulty = "Easy";
    } else if (choice === 2) {
        chances = 5;
        difficulty = "Medium";
    } else if (choice === 3) {
        chances = 3;
        difficulty = "Hard";
    }

    console.log("\nGreat! You have selected the " + difficulty + " difficulty level.");
    console.log("Let's start the game!\n");

    let state = "LOSE";
    let startTime = Date.now();

    for (let i = chances; i > 0; i--) {
        let answer = Number(await rl.question("Enter your guess: "))
        attempts++

        if (Number.isNaN(answer)) {
            console.log("Please input number! You've got penalty!\n")
            continue;
        }

        if (answer === hiddenNumber) {
            let duration = Date.now() - startTime;
            console.log("Congreatulations! You guessed the correct number in " + attempts + " attempts.");
            console.log(`Time to guess: ${(duration / 1000).toFixed(2)}s`);

            if (userBestScore[difficulty as keyof typeof userBestScore] === 0) {
                userBestScore[difficulty as keyof typeof userBestScore] = attempts;
            } else if (attempts < userBestScore[difficulty as keyof typeof userBestScore]) {
                userBestScore[difficulty as keyof typeof userBestScore] = attempts;
            }

            state = "WIN";
            break;
        } else if (answer > hiddenNumber) {
            console.log("Incorrect! The number is less than " + answer + "\n");
        } else if (answer < hiddenNumber) {
            console.log("Incorrect! The number is more than " + answer + "\n");
        }
    }

    if (state === "LOSE") {
        console.log("It's okay, you can try again!")
    }

    console.log("\n** Your best score **")
    console.log(`Easy: ${userBestScore.Easy} attempts`)
    console.log(`Medium: ${userBestScore.Medium} attempts`)
    console.log(`Hard: ${userBestScore.Hard} attempts\n`)

    while (true) {
        const gameContinue = await rl.question("Do you want to play again (y/n)? ")

        if (gameContinue.toLowerCase() === 'y') {
            gameState = true;
            break;
        } else if (gameContinue.toLowerCase() === 'n') {
            gameState = false;
            break;
        } else {
            console.log("There's no choice for that");
        }
    }

    console.clear();
}

console.log("\n** Thank you for playing! **");

rl.close();