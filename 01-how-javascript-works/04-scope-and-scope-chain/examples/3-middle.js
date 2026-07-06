// ─────────────────────────────────────────────────────────────
// Lesson 04 · Scope & the Scope Chain   |   Level 3 — Middle
// Concept:  Block scope (let/const) vs function scope (var) — and plain shadowing.
// Run:      node 01-how-javascript-works/04-scope-and-scope-chain/examples/3-middle.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

function leakDemo() {
  if (true) {
    var leaked = 'var ignores block boundaries';
    let contained = 'let respects block boundaries';
    console.log(leaked);
    // => var ignores block boundaries
    console.log(contained);
    // => let respects block boundaries
  }

  console.log(leaked); // `var` attaches to the nearest FUNCTION scope, not the `if` block
  // => var ignores block boundaries

  try {
    console.log(contained); // `let` attaches to the `if` block itself — gone once it ends
  } catch (err) {
    console.log(err instanceof ReferenceError); // => true
    console.log(err.message); // => contained is not defined
  }
}

leakDemo();

// Shadowing: a name declared in an inner scope hides (does NOT overwrite)
// the outer binding of the same name.
const label = 'outer label';

function shadowDemo() {
  const label = 'inner label'; // a brand-new, independent binding
  console.log(label); // resolution stops at the nearest match: inner
  // => inner label
}

shadowDemo();
console.log(label); // the outer binding was never touched
// => outer label

// ── Behind the scenes ────────────────────────────────────────
// `var` declarations attach to the nearest FUNCTION (or global) environment,
// so an `if` block doesn't wall them off. `let`/`const` attach to the
// nearest BLOCK environment — every `{ }` gets its own. Shadowing works
// because lookup stops at the FIRST match walking outward: shadowDemo's
// `label` is closer than the module-level one, so it wins, and the outer
// binding is never read, written, or altered.
