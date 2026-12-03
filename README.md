# JavaScript Browser Console Quiz Game

A simple JavaScript quiz game that runs directly inside a web browser console using `prompt()` and `alert()`.

## Features
- Stores questions and answers in a `quizQuestions` array of objects (5+ questions).
- Uses a `runQuiz()` function and a `for` loop to iterate through questions.
- Normalizes user input with `.toLowerCase()` and `.trim()` for accurate comparison.
- Gives immediate feedback via `alert()` after each question and displays the final score at the end.

## How to Run
1. Open any web browser (Chrome, Edge, Firefox, etc.) and open **Developer Tools > Console** (`F12` or `Ctrl + Shift + J` / `Cmd + Option + J`).
2. Copy the contents of `quiz.js`, paste it into the console, and press **Enter**.
3. Answer each prompt and view the feedback and final score alerts.