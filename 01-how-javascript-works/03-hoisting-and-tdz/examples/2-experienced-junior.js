// ─────────────────────────────────────────────────────────────
// Lesson 03 · Hoisting & the TDZ   |   Level 2 — Experienced Junior
// Concept:  Four declaration kinds side by side — `var`, `let`, function
//           DECLARATION, and function EXPRESSION — each hoists differently.
// Run:      node 01-how-javascript-works/03-hoisting-and-tdz/examples/2-experienced-junior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// Adapted from the learner's own first experiment with this exact file
// shape — this is the "aha" moment worth keeping intact and explaining.

console.log(x);
// => undefined  (var registered in the creation phase, initialized to
//    undefined; the `= 1` assignment hasn't run yet)

// console.log(y);
// => would throw ReferenceError: Cannot access 'y' before initialization.
//    `let` IS registered during the creation phase, but left UNINITIALIZED
//    — that gap is the Temporal Dead Zone (TDZ). Left commented out here so
//    this file still runs clean; Level 3 catches this exact error live.

console.log(foo);
// => [Function: foo]  (function DECLARATIONS are fully hoisted — name AND
//    body are both ready before line 1 runs, unlike var or let)

console.log(bar);
// => undefined  (`bar` is a `var`, so IT is hoisted same as `x` — but the
//    function VALUE on the right of `=` is a function EXPRESSION, which is
//    just a value being assigned to that var; it isn't hoisted at all)

var x = 1;
let y = 2;
function foo() {}
var bar = function () {};

// One more consequence worth seeing: `bar` being `undefined` up there isn't
// just a cosmetic difference from `foo` — it means CALLING bar() before its
// assignment line doesn't work the way calling foo() did.
try {
  // Re-declaring locally to prove the point without disturbing bar/foo above:
  console.log(earlyCall());
} catch (err) {
  console.log(err.constructor.name + ':', err.message);
  // => TypeError: earlyCall is not a function
}
var earlyCall = function () {
  return 'too late — this assignment had not run yet';
};

// ── Behind the scenes ────────────────────────────────────────
// Creation phase, in order of "how much is ready before your code runs":
// function declarations (name + body, fully callable) > var (name only,
// value undefined) > let/const (name reserved, but ACCESS throws until its
// own declaration line executes). A function expression gets no special
// treatment at all — it's just a value, hoisted (or not) exactly as far as
// whatever it's assigned to (`var`, here) is.
