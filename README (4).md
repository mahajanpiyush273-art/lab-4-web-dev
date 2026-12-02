# Lab 4 – JavaScript Quiz Game (Browser Console)

## Description
A simple quiz game that runs entirely in the browser console, with no HTML or DOM needed.
Questions are stored in an array of objects. A `for` loop asks each question with `prompt()`,
the answer is cleaned with `trim()` and `toLowerCase()`, feedback is shown with `alert()`,
and the final score is displayed at the end.

## Concepts used
- Arrays and objects (`quizQuestions`)
- Functions (`runQuiz()`, `getMessage()`, `saveHighScore()`)
- `for` loop and `if / else` conditionals
- `prompt()`, `alert()`, `confirm()`
- String methods `trim()` and `toLowerCase()`
- Score variable updated during the quiz

## Features
- 6 questions (minimum required: 5)
- Immediate feedback after every answer
- Correct answer and a **hint** shown for wrong answers
- Final score out of total, with a **score-based message**
- **High score** saved using local storage
- **Restart option** after the quiz ends
- Pressing Cancel stops the quiz safely

## How to run
1. Open any browser (Chrome or Edge) and press `F12`, then open the **Console** tab.
2. Copy the entire code from `quiz.js` and paste it into the console.
3. Press `Enter`. The first question appears.
4. Type your answer in the prompt box and press OK. Answers are not case-sensitive and extra spaces are ignored.
5. Check the feedback after each question and the final score at the end.

Note: if Chrome asks you to type `allow pasting` before pasting, type it and press Enter, then paste again.

## Files
- `quiz.js` – quiz code
- `README.md` – this file
