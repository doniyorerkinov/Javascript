// ─────────────────────────────────────────────────────────────
// Lesson 02 · Execution Context & Call Stack   |   Level 2 — Experienced Junior
// Concept:  Every execution context is built in two phases: a CREATION
//           phase (hoist declarations, bind `this`) that runs BEFORE any of
//           your code, then the EXECUTION phase that runs it line by line.
// Run:      node 01-how-javascript-works/02-execution-context-and-call-stack/examples/2-experienced-junior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// The GLOBAL execution context is created before line 1 ever runs. During
// its creation phase, the engine scans the whole file and registers every
// `var` and function DECLARATION up front — which is why this call works
// even though sum() is "defined" further down the file:
console.log('sum(2, 3) called before its declaration line:', sum(2, 3));
// => sum(2, 3) called before its declaration line: 5

function sum(a, b) {
  return a + b;
}

// `var` is registered in the creation phase too, but only ASSIGNED during
// the execution phase — so reading it beforehand gives `undefined`, not an
// error. (Lesson 03 goes deep on this; here we just need the two phases.)
console.log('helloVar before its assignment line:', helloVar);
// => helloVar before its assignment line: undefined
var helloVar = 'hi';
console.log('helloVar after its assignment line:', helloVar);
// => helloVar after its assignment line: hi

// A FUNCTION execution context does the same two-phase dance, plus one
// extra thing the global context doesn't need to figure out: what `this`
// is for THIS call. That gets decided during the function's creation
// phase, based on how the function was called.
function showThis() {
  // called as a plain function (no object before the dot) — in this
  // non-strict CommonJS module, `this` defaults to the global object.
  console.log('this is the global object:', this === globalThis);
}
showThis();
// => this is the global object: true

// ── Behind the scenes ────────────────────────────────────────
// "Execution context" = the environment a chunk of code runs in: its
// variable bindings, its scope, and its `this`. Every context — global or
// function — is built in a CREATION phase (register vars as undefined,
// register function declarations as fully callable, bind `this`) and then
// runs in an EXECUTION phase (your actual statements, top to bottom). The
// call stack (Level 1) is a stack of these contexts, not just of function
// names.
