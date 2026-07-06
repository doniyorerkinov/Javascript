// ─────────────────────────────────────────────────────────────
// Lesson 04 challenge 1 · Fix the shadowing bug
// Run:  node 01-how-javascript-works/04-scope-and-scope-chain/challenges/1-fix-the-shadowing-bug.js
// ─────────────────────────────────────────────────────────────
//
// applyDiscount should give members 20% off and everyone else 5% off.
// Members currently get the wrong price. Find the scoping bug and fix it —
// do not change the function's parameters or its default rate.
//
// TODO: fix the bug below so members get the 20% rate instead of 5%.

function applyDiscount(price, isMember) {
  let discountRate = 0.05; // default: 5% off for everyone

  if (isMember) {
    let discountRate = 0.2; // BUG: this shadows the outer variable instead
    // of updating it — the outer discountRate never changes.
  }

  return price - price * discountRate;
}

console.log(applyDiscount(100, false)); // expected: 95
console.log(applyDiscount(100, true)); // expected: 80 (bug: currently prints 95)
