// ─────────────────────────────────────────────────────────────
// Lesson 03 · Hoisting & the TDZ   |   Level 1 — New Junior
// Concept:  `var` is usable BEFORE its declaration line — it just reads as
//           `undefined` until the line that assigns it actually runs.
// Run:      node 01-how-javascript-works/03-hoisting-and-tdz/examples/1-new-junior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

console.log('before the declaration line, x is:', x);
// => before the declaration line, x is: undefined

var x = 5;

console.log('after the declaration line, x is:', x);
// => after the declaration line, x is: 5

// This looks strange the first time: how can you read `x` on a line BEFORE
// `var x = 5;` even appears, without crashing? Because `var x` itself is
// set up before any of this file's code runs — only the `= 5` part happens
// later, exactly where you wrote it.

// ── Behind the scenes ────────────────────────────────────────
// Before executing this file line by line, the engine already scanned it
// and registered `x` as a variable, initialized to `undefined`. That's
// "hoisting": the DECLARATION is known ahead of time; the ASSIGNMENT still
// only happens when its line is actually reached and run.
