// ─────────────────────────────────────────────────────────────
// Lesson 03 · Hoisting & the TDZ   |   Level 5 — Senior
// Concept:  Precisely: hoisting is REGISTERING a name in the lexical
//           environment during the creation phase — it is NOT the engine
//           textually moving your assignment up to the top of the scope.
// Run:      node 01-how-javascript-works/03-hoisting-and-tdz/examples/5-senior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// If hoisting really "moved the code up," then `var x = 'assigned'` inside
// an `if` would run unconditionally, and x would always end up 'assigned'
// no matter what the condition was. It doesn't. Proof:

function conditionalAssign(flag) {
  console.log('before the if, typeof x:', typeof x);
  // => before the if, typeof x: undefined
  // (true on BOTH calls below — registration happened in the creation
  // phase regardless of `flag`; nothing has been assigned yet either way)

  if (flag) {
    var x = 'assigned inside the if';
  }

  console.log('after the if, x =', x);
  // flag=true  => after the if, x = assigned inside the if
  // flag=false => after the if, x = undefined
  return x;
}

console.log('conditionalAssign(true):');
conditionalAssign(true);
console.log('conditionalAssign(false):');
conditionalAssign(false);

// The declaration (`var x` exists, defaulted to undefined) is hoisted. The
// ASSIGNMENT (`x = 'assigned inside the if'`) is NOT — it still only runs
// if and when the engine's execution phase actually reaches that line. Two
// separate things happening in two separate phases, not one thing moving.

// This is also why a function declaration is USABLE before its line but its
// BODY still only exists once, wherever it's written — hoisting registers
// "this name refers to a fully-formed function," it doesn't duplicate or
// relocate the function's source.
console.log(typeof describe);
// => function
function describe() {
  return 'defined right here, in the source — hoisting only registered the name early';
}
console.log(describe());
// => defined right here, in the source — hoisting only registered the name early

// ── Behind the scenes ────────────────────────────────────────
// Creation phase = a single pass that builds the lexical environment: walk
// the scope, register every `var`/function-declaration name (with their
// creation-phase defaults) and every `let`/`const`/`class` name (left
// uninitialized, i.e. TDZ). Execution phase = run the statements in the
// order they're written, exactly once, including whichever `if`/`for`
// branches actually get reached. "Hoisting" names the first pass; it says
// nothing about the second, which is why conditional assignments stay
// genuinely conditional.
