// ─────────────────────────────────────────────────────────────
// Lesson 01 · Engine & Runtime   |   Level 4 — Mid-Senior
// Concept:  Primitives are copied by value (each stack frame gets its own);
//           objects live on the heap and variables/parameters only hold a
//           reference — so two names can share (and mutate) the same object.
// Run:      node 01-how-javascript-works/01-engine-and-runtime/examples/4-mid-senior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

function bumpPrimitive(n) {
  n = n + 1; // reassigns the LOCAL copy in this frame; caller's value is untouched
  return n;
}

let count = 10;
const bumped = bumpPrimitive(count);
console.log('count (unchanged):', count);
// => count (unchanged): 10
console.log('bumped (new value):', bumped);
// => bumped (new value): 11

// count's value (10) was copied into the parameter `n` when bumpPrimitive
// was called. That copy lives in bumpPrimitive's own stack frame. Once the
// frame is popped, that copy is gone — it never touched the original.

function addRole(userObj) {
  userObj.role = 'admin'; // mutates the SAME heap object the caller points to
}

const user = { name: 'Ada' };
addRole(user);
console.log('user after addRole:', user);
// => user after addRole: { name: 'Ada', role: 'admin' }

// `user` never held the object — it held a reference (a heap address).
// That reference was copied into `userObj`, but a copy of a reference still
// points at the exact same heap allocation. Mutating through either name is
// mutating the one shared object.

function reassignParameter(userObj) {
  userObj = { name: 'Grace' }; // rebinds the LOCAL reference to a NEW object
}

reassignParameter(user);
console.log('user after reassignParameter:', user);
// => user after reassignParameter: { name: 'Ada', role: 'admin' }

// Reassigning the parameter only points the local reference at a different
// heap object — it does not reach back and change what the caller's `user`
// points to. Mutating properties reaches the shared object; reassigning the
// variable does not.

const a = { count: 1 };
const b = a; // copies the reference, not the object
b.count = 99;
console.log('a.count:', a.count, '| b.count:', b.count);
// => a.count: 99 | b.count: 99
console.log('a === b:', a === b);
// => a === b: true

// ── Behind the scenes ────────────────────────────────────────
// A stack frame holds fixed-size primitive values directly, so passing a
// number/string/boolean copies that value into the new frame. Objects,
// arrays, and functions are variable-sized, so they're allocated on the
// heap; a variable holding one is really just a pointer-sized reference.
// Passing that reference to a function copies the REFERENCE, not the
// object — which is why mutation is visible across names but reassignment
// is not.
