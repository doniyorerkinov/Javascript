// ─────────────────────────────────────────────────────────────
// Lesson 01 · Engine & Runtime   |   Level 3 — Middle
// Concept:  ONE call stack means synchronous work BLOCKS everything after it
//           — including things that "feel async" if they aren't wrapped in
//           an actual host API (timer, I/O, promise).
// Run:      node 01-how-javascript-works/01-engine-and-runtime/examples/3-middle.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

function slowSyncWork(iterations) {
  // A plain loop is 100% synchronous — the engine cannot pop this frame
  // off the call stack until this function returns. Nothing else can run
  // in the meantime, because there is nowhere else to run it: one thread,
  // one stack. Kept modest (a few hundred thousand iterations) so this
  // still finishes in a few milliseconds.
  let total = 0;
  for (let i = 0; i < iterations; i++) {
    total += i;
  }
  return total;
}

console.log('A: before the "slow" work');
// => A: before the "slow" work

const result = slowSyncWork(300000);
console.log('B: slow work finished, total =', result);
// => B: slow work finished, total = 44999850000

console.log('C: after the slow work');
// => C: after the slow work

// Now contrast with a HOST API. setTimeout hands work to Node (libuv), not
// to the JS engine's call stack — so it can only run once the current
// stack is completely empty, no matter how short the delay is.
setTimeout(() => {
  console.log('E: timer callback — runs AFTER the stack below is empty');
  // => E: timer callback — runs AFTER the stack below is empty
}, 0);

console.log('D: scheduled the timer, but D still runs before E');
// => D: scheduled the timer, but D still runs before E

// Real output order: A, B, C, D, E — never A, B, C, E, D. The timer callback
// cannot preempt running code; it has to wait its turn until the stack is
// empty and Node's event loop checks its timer queue.

// ── Behind the scenes ────────────────────────────────────────
// slowSyncWork() blocks lines B/C/D from an outside perspective, but it's
// really just one long-running stack frame — there's no "outside" to run
// concurrently with it. setTimeout's callback isn't on the call stack at
// all until the loop, and every synchronous line after it, has finished
// and the stack has fully unwound. Lesson 09 (the event loop) explains
// exactly how Node decides what runs next; for now, the takeaway is: a
// single call stack means synchronous code always runs to completion
// before anything else gets a turn.
