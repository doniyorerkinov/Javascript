# Challenges · Hoisting & the TDZ

## 1. The predict-the-output gauntlet

File: [`1-predict-the-output.js`](1-predict-the-output.js)

Seven numbered checkpoints, each mixing `var`, `let`, `const`, a function
declaration, and a function expression in a slightly different order. Every
checkpoint is wrapped so the file runs clean either way — some print a value
directly, others are expected to throw and are already caught for you.

**Before running it:**

1. For each of the 7 numbered checkpoints, write down what you think prints
   (or which error type, if you think it throws).
2. Run it:
   ```bash
   node 01-how-javascript-works/03-hoisting-and-tdz/challenges/1-predict-the-output.js
   ```
3. For every checkpoint you got wrong, find the matching case in
   [`solutions/1-predict-the-output.solution.js`](solutions/1-predict-the-output.solution.js)
   and read the *why*, not just the *what*.

If you get all 7 right without running, you've genuinely internalized the
difference between "hoisted and ready" (function declarations), "hoisted and
`undefined`" (`var`), "hoisted but in the TDZ" (`let`/`const`/`class`), and
"not hoisted at all" (function expressions — only their `var`/`let`/`const`
container is hoisted, per the usual rules for that keyword).
