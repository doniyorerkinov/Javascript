// ─────────────────────────────────────────────────────────────
// Solution · Engine & Runtime — Does synchronous work block the next log?
// Run:  node 01-how-javascript-works/01-engine-and-runtime/challenges/solutions/1-sync-blocks-the-stack.solution.js
// ─────────────────────────────────────────────────────────────

function sumOfSquares(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i * i;
  }
  return total;
}

console.log('1: start');
// => 1: start

setTimeout(() => {
  console.log('2: timer callback');
  // => 2: timer callback   (prints LAST — see explanation below)
}, 0);

console.log('3: about to run a synchronous loop (200,000 iterations)');
// => 3: about to run a synchronous loop (200,000 iterations)

const total = sumOfSquares(200000);
console.log('4: loop finished, total =', total);
// => 4: loop finished, total = 2666686666700000

console.log('5: end of the synchronous code');
// => 5: end of the synchronous code

// Real, correct print order: 1, 3, 4, 5, 2 — never 1, 2, 3, 4, 5.
//
// WHY:
// setTimeout doesn't hand your callback to the JS engine's call stack. It
// hands it to Node (libuv), which parks it in a timer queue and only lets
// the event loop check that queue once the call stack is completely empty.
// "0ms" means "as soon as possible after that" — it is NOT "immediately",
// because "immediately" would require preempting code that's already
// running, and a single call stack has no mechanism to preempt itself.
//
// So the engine runs line 1, registers the timer (line ~2, doesn't run the
// callback yet), runs line 3, then sumOfSquares(200000) — one long-lived
// stack frame that must fully return before anything else gets a turn —
// then line 4, then line 5. Only once the whole script's synchronous code
// has finished and the call stack is empty does Node check the timer queue
// and finally invoke the callback, printing "2" last.
//
// The size of the loop doesn't change the ORDER, only how long you wait for
// it: a bigger loop delays "4", "5", AND "2" equally, because "2" can't run
// until the stack is empty regardless of how it got that way.
