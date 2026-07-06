// ─────────────────────────────────────────────────────────────
// Lesson 05 · Closures   |   Level 3 — Middle
// Concept:  Closures give real data privacy — state nothing outside can reach directly.
// Run:      node 01-how-javascript-works/05-closures/examples/3-middle.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

function createCounter(start = 0) {
  let count = start; // lives ONLY in this environment — no property holds it

  return {
    increment() { count += 1; return count; },
    decrement() { count -= 1; return count; },
    value() { return count; },
  };
}

const counter = createCounter(10);

console.log(counter.value()); // => 10
console.log(counter.increment()); // => 11
console.log(counter.increment()); // => 12
console.log(counter.decrement()); // => 11

// There is no `.count` property to reach in from outside — the object
// literal never put one there.
console.log(counter.count); // => undefined
console.log(Object.keys(counter)); // => [ 'increment', 'decrement', 'value' ]

// A second call to createCounter gets a totally independent environment.
const other = createCounter(100);
console.log(other.increment()); // => 101
console.log(counter.value()); // unaffected by `other` — separate closures
// => 11

// ── Behind the scenes ────────────────────────────────────────
// `count` never becomes a property of the returned object, so nothing
// outside this function's environment can read or overwrite it directly —
// the only doors in are the three methods, and all three close over the
// SAME environment record. `other` is a different call to createCounter,
// so it gets its OWN environment record with its own independent `count`.
