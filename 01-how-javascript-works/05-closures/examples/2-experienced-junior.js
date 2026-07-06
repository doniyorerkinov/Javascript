// ─────────────────────────────────────────────────────────────
// Lesson 05 · Closures   |   Level 2 — Experienced Junior
// Concept:  Name it: a closure keeps its captured variable ALIVE and MUTABLE across calls.
// Run:      node 01-how-javascript-works/05-closures/examples/2-experienced-junior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// Adapted from the learner's own first experiment with this idea.
// (The original used `const a`, which throws on `a += 1` — see the aside below.)
function outer() {
  let a = 1;

  function inner() {
    console.log(a); // resolved via the scope chain, straight into outer's environment
    a += 1; // mutates that SAME retained binding — not a copy of it
  }

  return inner;
}

const fn = outer(); // outer() runs to completion and returns; its `a` stays
// alive on the heap only because `fn` still holds a reference to it

fn();
// => 1
fn();
// => 2
fn();
// => 3 (same retained environment across all three calls — never reset)

// Aside: if `a` had been declared with `const a = 1` instead, `a += 1`
// would throw — `const` bindings can't be reassigned, closure or not.
function outerWithConst() {
  const a = 1;
  return function innerWithConst() {
    try {
      a += 1;
    } catch (err) {
      console.log(err instanceof TypeError); // => true
      console.log(err.message); // => Assignment to constant variable.
    }
  };
}
outerWithConst()();

// ── Behind the scenes ────────────────────────────────────────
// `inner`'s [[Environment]] link points at the exact environment record
// created for THIS call to outer() — the one holding `a`. Every call to
// `fn` reuses that same record: the read-then-increment is visible on the
// next call because there is only one `a`, never a fresh one per call.
// This single mechanism is what makes data privacy (Level 3) and the
// classic loop bug (Level 4) both possible.
