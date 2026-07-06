// ─────────────────────────────────────────────────────────────
// Solution · Execution Context & Call Stack — Hand-trace a nested call order
// Run:  node 01-how-javascript-works/02-execution-context-and-call-stack/challenges/solutions/1-hand-trace-order.solution.js
// ─────────────────────────────────────────────────────────────

function validateOrder(order) {
  console.log('enter validateOrder');
  const result = calculateTotal(order);
  console.log('exit validateOrder');
  return result;
}

function calculateTotal(order) {
  console.log('enter calculateTotal');
  const withTax = applyTax(order.subtotal);
  const result = applyDiscount(withTax, order.discountPercent);
  console.log('exit calculateTotal');
  return result;
}

function applyTax(amount) {
  console.log('enter applyTax');
  const result = amount * 1.08;
  console.log('exit applyTax');
  return result;
}

function applyDiscount(amount, percent) {
  console.log('enter applyDiscount');
  const result = amount * (1 - percent / 100);
  console.log('exit applyDiscount');
  return result;
}

const total = validateOrder({ subtotal: 100, discountPercent: 10 });
// => enter validateOrder
// => enter calculateTotal
// => enter applyTax
// => exit applyTax
// => enter applyDiscount
// => exit applyDiscount
// => exit calculateTotal
// => exit validateOrder

console.log('total:', total);
// => total: 97.2

// WHY this order and no other:
// validateOrder's frame can't pop until calculateTotal returns, so "exit
// validateOrder" has to be the LAST line printed overall. Inside
// calculateTotal, applyTax is called (and must fully return) BEFORE
// applyDiscount is even called — calculateTotal's own code calls them one
// after another, not at the same time — so their enter/exit pairs never
// interleave with each other. The overall shape is exactly Level 1's
// nested-call pattern: opens outward in call order, closes back inward in
// the reverse order, because each frame is waiting directly on the one
// stacked on top of it.
