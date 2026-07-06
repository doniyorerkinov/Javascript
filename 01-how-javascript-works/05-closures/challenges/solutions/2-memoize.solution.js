// ─────────────────────────────────────────────────────────────
// Lesson 05 challenge 2 · memoize(fn) — SOLUTION
// Run:  node 01-how-javascript-works/05-closures/challenges/solutions/2-memoize.solution.js
// ─────────────────────────────────────────────────────────────

function memoize(fn) {
  const cache = new Map(); // private cache — lives only in this closure

  return function (arg) {
    if (cache.has(arg)) {
      return cache.get(arg);
    }
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
}

let calls = 0;
const slowSquare = (n) => {
  calls += 1;
  return n * n;
};

const fastSquare = memoize(slowSquare);

console.log(fastSquare(4)); // => 16
console.log(fastSquare(4)); // => 16
console.log(fastSquare(5)); // => 25
console.log(calls); // => 2

// ── Why this works ───────────────────────────────────────────
// `cache` is a local variable of memoize, closed over by the returned
// function. The first call(4) misses the cache, runs fn, and stores the
// result; the second call(4) hits the cache and returns without ever
// calling fn again — that's why `calls` stops at 2, not 3.
