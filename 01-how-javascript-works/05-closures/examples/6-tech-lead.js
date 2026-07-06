// ─────────────────────────────────────────────────────────────
// Lesson 05 · Closures   |   Level 6 — Tech-Lead
// Concept:  Closures power real patterns (once, memoize, module) — and a
//           review checklist for spotting the leak anti-pattern.
// Run:      node 01-how-javascript-works/05-closures/examples/6-tech-lead.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// PATTERN 1: once() — closes over a flag + a cached result so expensive
// setup runs exactly one time no matter how many times it's called.
function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      result = fn(...args);
      called = true;
    }
    return result;
  };
}

let setupRuns = 0;
const setup = once(() => { setupRuns += 1; return 'configured'; });
console.log(setup()); // => configured
console.log(setup()); // fn body did NOT run again — cached in the closure
// => configured
console.log(setupRuns); // => 1

// PATTERN 2: a tiny memoize() — closes over a cache so repeat calls with
// the same argument skip recomputation. (The fuller version is this
// lesson's challenge #2.)
function memoize(fn) {
  const cache = new Map();
  return function (n) {
    if (cache.has(n)) return cache.get(n);
    const result = fn(n);
    cache.set(n, result);
    return result;
  };
}

let calls = 0;
const square = memoize((n) => { calls += 1; return n * n; });
console.log(square(5)); // => 25
console.log(square(5)); // cache hit — fn body skipped entirely
// => 25
console.log(calls); // => 1

// PATTERN 3: the module pattern from lesson 04's Level 6 — privacy there is
// a closure too, not just a naming convention.

// ANTI-PATTERN: a handler-style closure that outlives its usefulness
// because nothing ever releases the reference to it. (Shown structurally —
// no real listener/timer here, so this file stays instant to run.)
function attachHandlerLeak(largeState) {
  // If a function like this gets registered somewhere long-lived (a global
  // emitter, a timer that's never cleared, a cache with no eviction) and is
  // never removed, `largeState` stays reachable forever through the
  // closure — even after the caller has no other reference to it at all.
  return function handler() { return largeState.id; };
}
const leakyHandler = attachHandlerLeak({ id: 'evt-1', payload: 'large payload' });
console.log(leakyHandler());
// => evt-1
// In real code: call removeListener()/clearInterval() (or simply let
// leakyHandler go out of scope) once it's no longer needed, so nothing
// keeps `largeState` reachable.

// REVIEW HEURISTICS for closures (the questions a tech lead asks):
// 1. Does this closure capture more than it uses? Narrow the capture
//    (Level 5) instead of pulling in a whole object/report/response.
// 2. Is this closure registered somewhere long-lived (listener, timer,
//    cache)? If so, is there a matching removal/cleanup path?
// 3. Is "private" state actually private (closed over), or just a
//    convention (an underscored property anyone can still touch)?
// 4. In a loop that creates callbacks: one shared binding, or one per
//    iteration? (Level 4.) Get this wrong and every callback agrees on the
//    same, usually final, value.

// ── Behind the scenes ────────────────────────────────────────
// once, memoize, and the module pattern all rely on the exact same
// mechanism: a returned function keeps a live link to the environment it
// was created in. Whether that's a feature (private state, a cache) or a
// bug (a leak) depends entirely on how long something keeps that link
// alive — the underlying mechanism itself is completely neutral.
