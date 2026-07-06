// ─────────────────────────────────────────────────────────────
// Solution · Hoisting & the TDZ — The predict-the-output gauntlet
// Run:  node 01-how-javascript-works/03-hoisting-and-tdz/challenges/solutions/1-predict-the-output.solution.js
// ─────────────────────────────────────────────────────────────

console.log('1:', typeof a);
// => 1: undefined
// `var a` is hoisted and defaulted to undefined in the creation phase;
// `typeof` on it before its assignment line is completely safe.
var a = 1;

try {
  console.log('2:', b);
} catch (err) {
  console.log('2:', err.constructor.name);
  // => 2: ReferenceError
  // `let b` IS registered in the creation phase, but left uninitialized —
  // reading it before its declaration line is a TDZ violation.
}
let b = 2;

console.log('3:', typeof greet);
// => 3: function
// Function DECLARATIONS are hoisted completely — name AND body are ready
// before line 1 of this file even ran.
function greet() {
  return 'hi';
}

try {
  console.log('4:', sayHi());
} catch (err) {
  console.log('4:', err.constructor.name);
  // => 4: TypeError
  // `sayHi` is a `var`, so the NAME is hoisted (defaulted to undefined) —
  // but the function VALUE is a function EXPRESSION assigned to it, which
  // isn't hoisted at all. Calling `undefined()` throws TypeError, not
  // ReferenceError — the name exists, it just isn't a function yet.
}
var sayHi = function () {
  return 'hi from an expression';
};

try {
  console.log('5:', typeof c);
} catch (err) {
  console.log('5:', err.constructor.name);
  // => 5: ReferenceError
  // `const` follows the exact same TDZ rule as `let` — `typeof` does not
  // grant immunity to a name that's declared but not yet initialized.
}
const c = 3;

console.log('6:', greet());
// => 6: hi
// By now execution has passed every declaration line involved — plain,
// unsurprising call to a fully-initialized function.

try {
  new Thing();
} catch (err) {
  console.log('7:', err.constructor.name);
  // => 7: ReferenceError
  // `class` declarations are hoisted-but-TDZ, just like `let`/`const` —
  // NOT fully hoisted like a function declaration, even though the syntax
  // (`class Thing {}`) looks similar to `function greet() {}` at a glance.
}
class Thing {}

// ── The one-line version of every case above ─────────────────
// function DECLARATIONS  → hoisted, fully ready               (checkpoint 3)
// var                     → hoisted, defaulted to undefined    (checkpoint 1)
// function EXPRESSIONS    → only as hoisted as their container  (checkpoint 4)
// let / const / class     → hoisted, but TDZ until their line   (checkpoints 2, 5, 7)
