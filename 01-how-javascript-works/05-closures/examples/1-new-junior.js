// ─────────────────────────────────────────────────────────────
// Lesson 05 · Closures   |   Level 1 — New Junior
// Concept:  A function returned from another function still remembers that function's variables.
// Run:      node 01-how-javascript-works/05-closures/examples/1-new-junior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

function makeGreeter(name) {
  // `name` belongs to this one call of makeGreeter.
  return function greet() {
    console.log(`Hello, ${name}!`);
  };
}

const greetSardor = makeGreeter('Sardor');
const greetMadina = makeGreeter('Madina');

greetSardor();
// => Hello, Sardor!
greetMadina();
// => Hello, Madina!

// By the time greetSardor() runs, makeGreeter('Sardor') already finished and
// returned, long ago — yet `greet` still knows exactly which name it belongs to.

// ── Behind the scenes ────────────────────────────────────────
// Each call to makeGreeter creates its own `name` and its own `greet`
// function. `greet` keeps a hidden link back to the exact call it was
// created in, so it can still read that call's `name` long after
// makeGreeter has returned. That hidden link is a closure.
