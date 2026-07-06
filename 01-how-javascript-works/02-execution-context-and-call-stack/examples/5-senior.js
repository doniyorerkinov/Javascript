// ─────────────────────────────────────────────────────────────
// Lesson 02 · Execution Context & Call Stack   |   Level 5 — Senior
// Concept:  What a stack frame conceptually holds, made visible via a real
//           stack trace — and why ES2015's "proper tail calls" don't save
//           you from stack overflow in V8/Node despite the spec allowing it.
// Run:      node 01-how-javascript-works/02-execution-context-and-call-stack/examples/5-senior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// A stack frame conceptually bundles up everything a paused call needs to
// resume correctly:
//   • the return address        — where to continue in the CALLER
//   • this call's own arguments and local variable bindings
//   • the `this` binding for this specific call
//   • a link to the outer (lexical) scope, for name resolution/closures
// None of that can be shared between calls — which is exactly why each
// nested call needs its OWN frame, and why a captured `Error().stack` reads
// as a literal list of those frames, innermost first.

function whoCalledMe() {
  const err = new Error('inspecting the stack, not throwing it');
  return err.stack.split('\n').slice(1); // drop the "Error: message" line — keep only frame lines
}

function levelA() { return levelB(); }
function levelB() { return levelC(); }
function levelC() { return whoCalledMe(); }

const frames = levelA();
console.log(frames[0].includes('whoCalledMe'));
// => true
console.log(frames[1].includes('levelC'));
// => true
console.log(frames[2].includes('levelB'));
// => true
console.log(frames[3].includes('levelA'));
// => true

// The trace reads innermost-call-first: whoCalledMe (deepest, paused right
// now), then levelC, levelB, levelA — the exact reverse of call order,
// because that's the order each frame will pop as calls return.

// ---- Tail calls: an optimization the spec allows, V8 doesn't ship -------
// ES2015 defined "proper tail calls" (PTC): if a function's very last
// action is `return someOtherFunction(...)` — no pending work like a "+"
// left afterward — a spec-compliant engine is ALLOWED to reuse the current
// frame instead of pushing a new one, making that exact shape safe at
// unlimited depth. In practice, V8 (and every other major engine) never
// shipped it. This function is written in the textbook "proper tail call"
// shape, and it still overflows in Node:
function tailShapedRecurse(n, acc) {
  if (n === 0) return acc;
  return tailShapedRecurse(n - 1, acc + n); // nothing pending after the call — a real tail call, spec-wise
}

try {
  const result = tailShapedRecurse(1000000, 0);
  console.log('tail-shaped recursion result:', result);
} catch (err) {
  console.log('tail-shaped recursion still overflowed in V8:', err.constructor.name);
  // => tail-shaped recursion still overflowed in V8: RangeError
}

// ── Behind the scenes ────────────────────────────────────────
// `Error().stack` is a direct window into the call stack's frame list at
// the moment the Error was constructed — proof the "stack" in call stack
// isn't a metaphor. And the tail-call result is a reminder that "the spec
// permits it" and "the engine you're actually shipping to does it" are two
// different facts — for real, deep recursion in Node, an iterative rewrite
// (Level 4) is the dependable fix, not a hopeful tail-call shape.
