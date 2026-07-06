// ─────────────────────────────────────────────────────────────
// Lesson 04 · Scope & the Scope Chain   |   Level 4 — Mid-Senior
// Concept:  Accidental shadowing and accidental globals are real production bugs;
//           lexical scope is what lets you find them by READING, not by tracing calls.
// Run:      node 01-how-javascript-works/04-scope-and-scope-chain/examples/4-mid-senior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// PITFALL 1: accidental shadowing. Looks like it accumulates a cart total —
// it doesn't, because of one stray `let`.
function buggyCartTotal(prices) {
  let total = 0;

  prices.forEach((price) => {
    if (price > 0) {
      let total = total + price; // BUG: `let` here declares a NEW `total`,
      // shadowing the outer one — and reads it from ITSELF before it's
      // initialized (the TDZ from lesson 03), since the RHS runs before
      // this line's own declaration finishes.
    }
  });

  return total;
}

try {
  buggyCartTotal([10, 20, 30]);
} catch (err) {
  console.log(err instanceof ReferenceError); // => true
  console.log(err.message); // => Cannot access 'total' before initialization
}

// THE FIX: reuse the outer binding on purpose — no new declaration.
function fixedCartTotal(prices) {
  let total = 0;

  prices.forEach((price) => {
    if (price > 0) {
      total = total + price; // resolves OUTWARD to the real total — no shadowing
    }
  });

  return total;
}

console.log(fixedCartTotal([10, 20, 30]));
// => 60

// PITFALL 2: relying on globals. CommonJS modules (unlike ES modules or
// 'use strict' code) run in SLOPPY mode by default, so a plain assignment
// with no declaration doesn't throw — it silently creates a property on the
// real global object, reachable from anywhere.
function leaksToGlobal() {
  accidentalGlobal = 'oops'; // no let/const/var: assignment, not declaration
}

leaksToGlobal();
console.log(typeof globalThis.accidentalGlobal); // => string
console.log(accidentalGlobal); // reachable from ANY scope, unintentionally
// => oops
delete globalThis.accidentalGlobal; // clean up after the demo

// ── Behind the scenes ────────────────────────────────────────
// The engine creates a fresh block environment for the `if` body on every
// forEach call. In the buggy version, that block hoists its OWN `total`
// binding (in the TDZ until its declaration line finishes), so
// `total + price` reads the block's own uninitialized `total` — never the
// outer one. Because scope is LEXICAL, this is a mistake you can find by
// reading the nesting alone; a dynamically-scoped language would resolve
// `total` based on the caller instead, so the same line could mean
// something different every time it ran — unreasonable to review statically.
