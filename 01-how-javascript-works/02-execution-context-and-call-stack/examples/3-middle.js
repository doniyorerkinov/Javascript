// ─────────────────────────────────────────────────────────────
// Lesson 02 · Execution Context & Call Stack   |   Level 3 — Middle
// Concept:  The call stack has a size limit. A function that calls itself
//           without ever stopping runs out of room — a genuine RangeError,
//           not a hang — and it's worth knowing how to catch it safely.
// Run:      node 01-how-javascript-works/02-execution-context-and-call-stack/examples/3-middle.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

function recurse(depth) {
  return recurse(depth + 1); // no base case — every call pushes another frame, forever
}

try {
  recurse(0);
  console.log('unreachable: recurse(0) never returns normally');
} catch (err) {
  console.log('error type:', err.constructor.name);
  // => error type: RangeError
  console.log('error message:', err.message);
  // => error message: Maximum call stack size exceeded
}

console.log('the program is still alive after the catch');
// => the program is still alive after the catch

// The exact recursion depth reached before overflowing depends on the
// engine, the platform, and each frame's size — it is NOT a fixed number
// you should ever code against. What IS guaranteed: it throws a genuine,
// catchable JavaScript error. It does not silently hang and it does not
// crash the process outright (uncaught, it WOULD crash the process — the
// try/catch here is what keeps this file exiting cleanly).

// ── Behind the scenes ────────────────────────────────────────
// Every call to recurse() pushes a new frame on top of the last one, and
// none of them ever return — so frames pile up until the engine hits its
// call-stack size limit and refuses to push another. Detecting that
// condition and throwing RangeError is the engine protecting the process
// from actually exhausting its memory; without that guard, unbounded
// recursion would eventually crash much harder than a catchable error.
