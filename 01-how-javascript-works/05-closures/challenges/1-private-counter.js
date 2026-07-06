// ─────────────────────────────────────────────────────────────
// Lesson 05 challenge 1 · Private counter
// Run:  node 01-how-javascript-works/05-closures/challenges/1-private-counter.js
// ─────────────────────────────────────────────────────────────
//
// Build createCounter(start) using a closure, so the internal count is NOT
// reachable as a property from outside — only through the returned methods.
//
// Requirements:
//   - increment() adds 1 and returns the new value
//   - decrement() subtracts 1 and returns the new value, but NEVER below 0
//   - value() returns the current count without changing it
//   - the count itself must not exist as a property anywhere on the
//     returned object (no `counter.count`)

function createCounter(start = 0) {
  // TODO: keep `count` private inside this function's scope (a closure),
  // not as a property of the returned object.

  return {
    increment() {
      // TODO
    },
    decrement() {
      // TODO
    },
    value() {
      // TODO
    },
  };
}

const counter = createCounter(2);
console.log(counter.value()); // expected: 2
console.log(counter.increment()); // expected: 3
console.log(counter.decrement()); // expected: 2
console.log(counter.decrement()); // expected: 1
console.log(counter.decrement()); // expected: 0
console.log(counter.decrement()); // expected: 0 (never goes negative)
console.log(counter.count); // expected: undefined
