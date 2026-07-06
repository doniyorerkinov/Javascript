// ─────────────────────────────────────────────────────────────
// Lesson 05 challenge 1 · Private counter — SOLUTION
// Run:  node 01-how-javascript-works/05-closures/challenges/solutions/1-private-counter.solution.js
// ─────────────────────────────────────────────────────────────

function createCounter(start = 0) {
  let count = start; // lives only in this closure — never becomes a property

  return {
    increment() {
      count += 1;
      return count;
    },
    decrement() {
      if (count > 0) count -= 1;
      return count;
    },
    value() {
      return count;
    },
  };
}

const counter = createCounter(2);
console.log(counter.value()); // => 2
console.log(counter.increment()); // => 3
console.log(counter.decrement()); // => 2
console.log(counter.decrement()); // => 1
console.log(counter.decrement()); // => 0
console.log(counter.decrement()); // => 0
console.log(counter.count); // => undefined

// ── Why this works ───────────────────────────────────────────
// `count` is a local variable of createCounter, never assigned onto the
// returned object. The three methods all close over that SAME environment
// record, so they can read and mutate `count` — but nothing outside this
// function's scope chain has any path to it at all.
