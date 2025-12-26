import * as readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';

const rl = readline.createInterface({ input, output });

// Welcome message
console.log("Welcome to the Number Guessing Game!\n\
I'm thinking of a number between 1 and 100.\n\
You only have a few chances to guess the correct number.\n")

console.log("Please select the difficulty level:\n\
1. Easy (10 chances)\n\
2. Medium (5 chances)\n\
3. Hard (3 chances)\n")