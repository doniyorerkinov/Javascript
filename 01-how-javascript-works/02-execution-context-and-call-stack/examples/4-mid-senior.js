// ─────────────────────────────────────────────────────────────
// Lesson 02 · Execution Context & Call Stack   |   Level 4 — Mid-Senior
// Concept:  Naive recursion over real, unbounded-size input is a production
//           risk (stack depth scales with input size); an iterative version
//           uses one frame no matter how big the input is.
// Run:      node 01-how-javascript-works/02-execution-context-and-call-stack/examples/4-mid-senior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

function sumArrayRecursive(arr, i = 0) {
  if (i >= arr.length) return 0;
  // the pending "arr[i] + ..." means this frame must stay alive until the
  // recursive call underneath it resolves — one frame per array element.
  return arr[i] + sumArrayRecursive(arr, i + 1);
}

function sumArrayIterative(arr) {
  // ONE frame for the whole call, no matter how large arr is — the loop
  // reuses the same frame's local variables on every pass.
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}

const smallArray = Array.from({ length: 1000 }, (_, i) => i + 1);
console.log('small array, recursive:', sumArrayRecursive(smallArray));
// => small array, recursive: 500500
console.log('small array, iterative:', sumArrayIterative(smallArray));
// => small array, iterative: 500500

// At 1,000 elements, both approaches work and the recursive one even reads
// nicely. The risk shows up once "array size" stops being a toy number —
// which, in real code, is exactly the kind of input a junior dev tests with
// small fixtures and never sees fail until it hits production data.
const hugeArray = Array.from({ length: 200000 }, (_, i) => i + 1);

let recursiveOutcome;
try {
  recursiveOutcome = sumArrayRecursive(hugeArray);
  console.log('huge array, recursive:', recursiveOutcome);
} catch (err) {
  console.log('huge array, recursive blew the stack:', err.constructor.name);
  // => huge array, recursive blew the stack: RangeError
}

console.log('huge array, iterative:', sumArrayIterative(hugeArray));
// => huge array, iterative: 20000100000

// ── Behind the scenes ────────────────────────────────────────
// sumArrayRecursive's stack depth is O(n) in the array length, because each
// call has unfinished work ("arr[i] + ...") waiting on the one below it —
// none of those frames can pop until the deepest one returns first.
// sumArrayIterative's stack depth is O(1): the whole traversal happens
// inside ONE frame's loop. The lesson isn't "never recurse" — it's "know
// whether your recursion's depth is bounded by something you control, or by
// the size of whatever data shows up at runtime."
