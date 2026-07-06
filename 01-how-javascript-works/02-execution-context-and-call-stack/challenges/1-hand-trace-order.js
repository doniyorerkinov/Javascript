// ─────────────────────────────────────────────────────────────
// Challenge 1 · Execution Context & Call Stack — Hand-trace a nested call order
// Run:  node 01-how-javascript-works/02-execution-context-and-call-stack/challenges/1-hand-trace-order.js
// ─────────────────────────────────────────────────────────────
//
// Before changing anything: hand-trace the ENTER/EXIT order of the four
// functions below for the call at the bottom of this file. Write your
// prediction in the comment block, THEN do the TODOs, THEN run it.

function validateOrder(order) {
  return calculateTotal(order);
}

function calculateTotal(order) {
  const withTax = applyTax(order.subtotal);
  return applyDiscount(withTax, order.discountPercent);
}

function applyTax(amount) {
  return amount * 1.08;
}

function applyDiscount(amount, percent) {
  return amount * (1 - percent / 100);
}

// TODO 1: write your predicted enter/exit order here, e.g.
//   enter validateOrder, enter calculateTotal, enter applyTax, exit applyTax, ...
//
// My prediction: ___________________________________________________

// TODO 2: add console.log('enter <name>') as the first line, and
// console.log('exit <name>') as the last line before each return, in ALL
// FOUR functions above. Then run this file and compare against TODO 1.

const total = validateOrder({ subtotal: 100, discountPercent: 10 });
console.log('total:', total);
// => total: 97.2
