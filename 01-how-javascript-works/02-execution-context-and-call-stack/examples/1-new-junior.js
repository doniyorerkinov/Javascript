// ─────────────────────────────────────────────────────────────
// Lesson 02 · Execution Context & Call Stack   |   Level 1 — New Junior
// Concept:  Each function call is pushed onto the call stack; it's popped
//           off when the function returns. Nested calls stack up in order.
// Run:      node 01-how-javascript-works/02-execution-context-and-call-stack/examples/1-new-junior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

function first() {
  console.log('enter first');
  second();
  console.log('exit first');
}

function second() {
  console.log('enter second');
  third();
  console.log('exit second');
}

function third() {
  console.log('enter third');
  console.log('exit third');
}

first();
// => enter first
// => enter second
// => enter third
// => exit third
// => exit second
// => exit first

// Notice the shape: it opens outward (first, second, third) and then closes
// back inward in the OPPOSITE order (third, second, first). That's not a
// coincidence — it's the call stack being Last-In-First-Out.

// ── Behind the scenes ────────────────────────────────────────
// Calling first() pushes a frame for first. While first is still running,
// calling second() pushes a frame for second ON TOP of first's frame —
// first is now paused, not finished. Same again for third on top of
// second. Each function can only fully "exit" (pop its frame) once
// everything it called has already returned — which is exactly why the
// "exit" logs come back out in reverse of the "enter" logs.
