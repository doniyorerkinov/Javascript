// ─────────────────────────────────────────────────────────────
// Lesson 04 challenge 1 · Fix the shadowing bug — SOLUTION
// Run:  node 01-how-javascript-works/04-scope-and-scope-chain/challenges/solutions/1-fix-the-shadowing-bug.solution.js
// ─────────────────────────────────────────────────────────────

function applyDiscount(price, isMember) {
  let discountRate = 0.05; // default: 5% off for everyone

  if (isMember) {
    discountRate = 0.2; // FIX: assign to the OUTER binding, no new declaration
  }

  return price - price * discountRate;
}

console.log(applyDiscount(100, false)); // => 95
console.log(applyDiscount(100, true)); // => 80

// ── Why this works ───────────────────────────────────────────
// Dropping the `let` means this line is a plain assignment, not a
// declaration — identifier resolution walks OUTWARD from the `if` block,
// finds `discountRate` already declared in applyDiscount's scope, and
// updates that single binding. No second, shadowing `discountRate` is ever
// created inside the block.
