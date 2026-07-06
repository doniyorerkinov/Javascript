// ─────────────────────────────────────────────────────────────
// Lesson 01 · Engine & Runtime   |   Level 1 — New Junior
// Concept:  JS runs on ONE thread, top to bottom, in the order it's written.
// Run:      node 01-how-javascript-works/01-engine-and-runtime/examples/1-new-junior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

console.log('1: first line');
// => 1: first line

console.log('2: second line');
// => 2: second line

function thirdLine() {
  console.log('3: inside a function');
  // => 3: inside a function
}

thirdLine();

console.log('4: after the function call');
// => 4: after the function call

// Nothing here runs "at the same time" as anything else. JS has exactly one
// thread doing exactly one thing at a time, so the order you read is the
// order it happens — even once functions start calling other functions.

// ── Behind the scenes ────────────────────────────────────────
// The engine reads your file top to bottom and executes each statement in
// order, one at a time. Calling thirdLine() doesn't "branch off" — the
// engine pauses right after the call, jumps into thirdLine(), finishes it
// completely, then comes back and continues with line 4. That pause-and-
// return behavior is the call stack, which the next example names directly.
