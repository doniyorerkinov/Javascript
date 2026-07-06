// ─────────────────────────────────────────────────────────────
// Lesson 03 · Hoisting & the TDZ   |   Level 3 — Middle
// Concept:  `let`/`const`/`class` are hoisted too — but land in the
//           Temporal Dead Zone (TDZ): registered, yet UNINITIALIZED.
//           Touching them before their line throws ReferenceError, and
//           `typeof` does NOT save you the way it does for undeclared names.
// Run:      node 01-how-javascript-works/03-hoisting-and-tdz/examples/3-middle.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

try {
  console.log(score);
} catch (err) {
  console.log(err.constructor.name + ':', err.message);
  // => ReferenceError: Cannot access 'score' before initialization
}
let score = 100;

// `typeof` is famous for being "safe" on names that were never declared at
// all — but that safety does NOT extend to a name that WAS declared and is
// simply still in its TDZ. The engine has to tell those two situations
// apart, and it does, by throwing in the second case:
try {
  console.log(typeof rank);
} catch (err) {
  console.log(err.constructor.name + ':', err.message);
  // => ReferenceError: Cannot access 'rank' before initialization
}
let rank = 'gold';

// Contrast: a name that was NEVER declared anywhere in this file — `typeof`
// on THAT is completely safe and just reports 'undefined'.
console.log(typeof neverDeclaredAnywhere);
// => undefined

// `class` declarations share `let`'s TDZ behavior, not a function
// declaration's full hoisting — a common surprise, since `class` LOOKS like
// it should behave like `function`.
try {
  new Player();
} catch (err) {
  console.log(err.constructor.name + ':', err.message);
  // => ReferenceError: Cannot access 'Player' before initialization
}
class Player {}

console.log(new Player() instanceof Player);
// => true

// ── Behind the scenes ────────────────────────────────────────
// During the creation phase, `let`/`const`/`class` names ARE registered in
// the lexical environment (that's why `typeof` can't treat them as
// "undeclared" — the engine already knows the name exists) but are left in
// an UNINITIALIZED state until their declaration line actually executes.
// Any read of the name before that point — including through `typeof` — is
// a TDZ violation and throws. `var` and function declarations skip the TDZ
// entirely because their creation-phase initial value (`undefined`, or the
// full function) is ready immediately, with nothing left to initialize.
