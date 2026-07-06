// ─────────────────────────────────────────────────────────────
// Lesson 05 · Closures   |   Level 4 — Mid-Senior
// Concept:  The classic var-in-a-loop bug, and three real fixes, run side by side.
// Run:      node 01-how-javascript-works/05-closures/examples/4-mid-senior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// THE BUG: every callback closes over the SAME `var i`, which keeps
// changing after each iteration. By the time the callbacks actually run,
// the loop is long over and `i` has already reached its final value.
const buggyCallbacks = [];
for (var i = 0; i < 3; i++) {
  buggyCallbacks.push(function () { return i; });
}
console.log(buggyCallbacks.map((fn) => fn())); // all three closed over ONE shared `i`
// => [ 3, 3, 3 ]

// FIX 1 — `let`: the spec gives `for (let ...)` a fresh binding of `j` PER
// ITERATION (copying the previous value forward), instead of one shared `i`.
const letCallbacks = [];
for (let j = 0; j < 3; j++) {
  letCallbacks.push(function () { return j; });
}
console.log(letCallbacks.map((fn) => fn()));
// => [ 0, 1, 2 ]

// FIX 2 — IIFE: manually create a brand-new scope per iteration, and
// capture the CURRENT value into a parameter of that scope.
const iifeCallbacks = [];
for (var k = 0; k < 3; k++) {
  iifeCallbacks.push((function (capturedK) {
    return function () { return capturedK; };
  })(k));
}
console.log(iifeCallbacks.map((fn) => fn()));
// => [ 0, 1, 2 ]

// FIX 3 — `.bind`: pre-bind the CURRENT value as an argument, so the
// callback receives it by value instead of closing over the loop variable.
const boundCallbacks = [];
for (var m = 0; m < 3; m++) {
  boundCallbacks.push(function (capturedM) { return capturedM; }.bind(null, m));
}
console.log(boundCallbacks.map((fn) => fn()));
// => [ 0, 1, 2 ]

// ── Behind the scenes ────────────────────────────────────────
// `var` is function-scoped: the whole loop shares ONE environment and one
// `i`, so every closure resolves the same final value once the loop ends.
// `let` in a `for` header is special-cased by the spec to create a NEW
// binding per iteration, so each closure gets its own `j`. The IIFE and
// `.bind` fixes fake that same effect by hand — each closure receives its
// own PARAMETER binding (a fresh environment) instead of sharing the loop's.
