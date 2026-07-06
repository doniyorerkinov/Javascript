// ─────────────────────────────────────────────────────────────
// Lesson 05 challenge 2 · memoize(fn)
// Run:  node 01-how-javascript-works/05-closures/challenges/2-memoize.js
// ─────────────────────────────────────────────────────────────
//
// Build memoize(fn): given a single-argument, pure function `fn`, return a
// new function that caches results by argument, so repeated calls with the
// SAME argument skip re-running `fn`.
//
// Requirements:
//   - the cache must live in a closure (not a global, not a property on fn)
//   - calling the memoized function twice with the same argument must only
//     invoke the original fn once

function memoize(fn) {
  // TODO: create a cache (e.g. a Map) in this closure, and return a
  // function that checks the cache before calling fn.
  return function (arg) {
    return fn(arg); // TODO: replace with cache-checking logic
  };
}

let calls = 0;
const slowSquare = (n) => {
  calls += 1;
  return n * n;
};

const fastSquare = memoize(slowSquare);

console.log(fastSquare(4)); // expected: 16
console.log(fastSquare(4)); // expected: 16 (from cache)
console.log(fastSquare(5)); // expected: 25
console.log(calls); // expected: 2 (not 3 — the second call(4) should be cached)
