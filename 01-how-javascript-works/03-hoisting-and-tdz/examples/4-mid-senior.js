// ─────────────────────────────────────────────────────────────
// Lesson 03 · Hoisting & the TDZ   |   Level 4 — Mid-Senior
// Concept:  A REAL bug that comes from relying on hoisting — `var` looking
//           block-scoped when it isn't — and the fix: declare before use,
//           with an explicit default, instead of leaning on hoisting at all.
// Run:      node 01-how-javascript-works/03-hoisting-and-tdz/examples/4-mid-senior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// ---- The buggy version --------------------------------------------------
function getDiscountBuggy(isVip) {
  if (isVip) {
    var discount = 0.2; // written as if this only exists "inside the if"
  }
  // `var` is FUNCTION-scoped, not block-scoped — it's hoisted to the top of
  // getDiscountBuggy regardless of the `if`, so this line never throws,
  // even when isVip is false. That silence is the bug: no crash, no
  // warning, just a quietly wrong value flowing onward.
  return discount;
}

console.log(getDiscountBuggy(true));
// => 0.2
console.log(getDiscountBuggy(false));
// => undefined   (a caller doing `total * (1 - getDiscountBuggy(false))`
//    would get `total * NaN` — a silent data bug, not an obvious crash)

// ---- The fix: declare before use, with an explicit default --------------
function getDiscountFixed(isVip) {
  let discount = 0; // declared up front, in the scope that actually needs it
  if (isVip) {
    discount = 0.2;
  }
  return discount;
}

console.log(getDiscountFixed(true));
// => 0.2
console.log(getDiscountFixed(false));
// => 0

// Both versions "work" for the VIP path. The bug only shows up on the path
// nobody tested by hand — which is exactly the kind of bug hoisting hides:
// it doesn't fail loudly, it just quietly returns `undefined` instead of a
// real default.

// ── Behind the scenes ────────────────────────────────────────
// `var discount` is hoisted to the top of getDiscountBuggy's execution
// context during its creation phase, initialized to `undefined` — the `if`
// controls whether the ASSIGNMENT (`= 0.2`) runs, never whether the
// DECLARATION exists. `let discount = 0` in the fixed version puts the
// variable in the exact scope the logic is about and gives it a real value
// on every path, so there's no gap for a caller to fall into.
