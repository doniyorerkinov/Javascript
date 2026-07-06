// ─────────────────────────────────────────────────────────────
// Challenge 1 · Engine & Runtime — Does synchronous work block the next log?
// Run:  node 01-how-javascript-works/01-engine-and-runtime/challenges/1-sync-blocks-the-stack.js
// ─────────────────────────────────────────────────────────────
//
// Predict the exact print order of the five numbered logs BEFORE running.
// Write your prediction (and your reasoning about the call stack) as a
// comment at the bottom of this file, then run it and compare.

function sumOfSquares(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i * i;
  }
  return total;
}

console.log('1: start');

setTimeout(() => {
  console.log('2: timer callback');
}, 0);

console.log('3: about to run a synchronous loop (200,000 iterations)');
const total = sumOfSquares(200000);
console.log('4: loop finished, total =', total);

console.log('5: end of the synchronous code');

// TODO (fill this in before you run the file):
// My predicted order is: ___, ___, ___, ___, ___
// My reasoning: ______________________________________________
