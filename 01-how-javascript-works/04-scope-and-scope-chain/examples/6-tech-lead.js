// ─────────────────────────────────────────────────────────────
// Lesson 04 · Scope & the Scope Chain   |   Level 6 — Tech-Lead
// Concept:  The scope chain is the foundation the module pattern (and closures,
//           next lesson) are built on — plus a review checklist for scope bugs.
// Run:      node 01-how-javascript-works/04-scope-and-scope-chain/examples/6-tech-lead.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// PATTERN: the module pattern hides internals using nothing but the scope
// chain — only names declared inside the IIFE are reachable from inside
// it; nothing leaks out unless it's explicitly returned. (Lesson 05
// explains WHY the returned methods keep working after the IIFE has
// already finished running — that's the closure half of this mechanism.)
const counterModule = (function () {
  let count = 0; // private: unreachable from outside this scope chain

  return {
    increment() { count += 1; return count; },
    value() { return count; },
  };
})();

console.log(counterModule.value()); // => 0
console.log(counterModule.increment()); // => 1
console.log(counterModule.increment()); // => 2
console.log(counterModule.count); // never existed as a property at all
// => undefined

// ANTI-PATTERN: same idea, done wrong — "private" state that isn't,
// because it's hung off a shared global instead of kept in a scope only
// reachable through a returned API.
globalThis.sharedCount = 0; // "private" in name only
function badIncrement() { globalThis.sharedCount += 1; return globalThis.sharedCount; }
console.log(badIncrement()); // => 1
console.log(globalThis.sharedCount); // anyone, anywhere, can read or overwrite this
// => 1
delete globalThis.sharedCount; // clean up after the demo

// REVIEW HEURISTICS for scope-chain bugs (the questions a tech lead asks):
// 1. Does this let/const inside a block or callback shadow an outer name
//    the author meant to REUSE? (Level 4's accumulator bug.)
// 2. Is a `var` relied on to leak out of a block on purpose, or is that
//    leak an accident nobody noticed? (Level 3.)
// 3. Could this state live in a closed-over local instead of a global or a
//    shared mutable object? (Prefer the module pattern above.)
// 4. Reading unfamiliar code: can you name every scope between a
//    variable's use and its declaration? If not, the nesting is too deep,
//    or the name was reused too far from where it's declared.

// ── Behind the scenes ────────────────────────────────────────
// counterModule's returned methods keep a live link to the IIFE's
// environment record through the exact outer-environment-reference
// mechanism from Level 5 — the scope chain isn't torn down just because
// the IIFE already returned. That "environment kept alive past its own
// function's return" is precisely what lesson 05 names directly: a closure.
