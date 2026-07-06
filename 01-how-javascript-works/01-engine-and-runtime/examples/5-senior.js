// ─────────────────────────────────────────────────────────────
// Lesson 01 · Engine & Runtime   |   Level 5 — Senior
// Concept:  V8 tiers up "hot" code (Ignition → TurboFan) once it has seen
//           enough calls with stable argument shapes; unstable shapes can
//           force a deopt back to slower, more general code.
// Run:      node 01-how-javascript-works/01-engine-and-runtime/examples/5-senior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// V8 doesn't wait for permission to optimize. Ignition (the bytecode
// interpreter) runs every function from its very first call and profiles
// it as it goes. Once a function is called enough times with consistent
// argument "shapes" (same types, same object layouts), TurboFan compiles an
// optimized machine-code version and V8 swaps it in transparently, mid-run.
// That swap is what "JIT warm-up" refers to.

function hotMath(x) {
  return x * 2 + 1;
}

function runMany(fn, iterations) {
  let sum = 0;
  for (let i = 0; i < iterations; i++) sum += fn(i);
  return sum;
}

const ITERATIONS = 200_000; // modest on purpose — the whole file stays well under a second

function timeRun() {
  const start = process.hrtime.bigint();
  const sum = runMany(hotMath, ITERATIONS);
  const durationMicros = Number(process.hrtime.bigint() - start) / 1000;
  return { sum, durationMicros };
}

const coldRun = timeRun(); // pass 1: V8 has barely seen hotMath yet — likely still interpreted
const warmRun = timeRun(); // pass 2: hotMath has now run 200k+ times — a strong TurboFan candidate
const hotRun = timeRun();  // pass 3: if a tier-up was going to happen, it almost certainly already has

console.log('all three passes computed the identical sum:', coldRun.sum === warmRun.sum && warmRun.sum === hotRun.sum);
// => all three passes computed the identical sum: true

// The raw timings below are printed for real observation, not asserted as a
// strict rule — wall-clock JIT behavior depends on the machine, OS
// scheduler, and V8 build, so the exact numbers change every run. The values
// in the comment are one genuine capture from this file on the dev machine;
// the SHAPE (cold is the slowest of the three, warm/hot land close together)
// is the typical pattern, not a promise this specific run will show it.
console.log(`cold=${coldRun.durationMicros.toFixed(0)}us warm=${warmRun.durationMicros.toFixed(0)}us hot=${hotRun.durationMicros.toFixed(0)}us`);
// => cold=1571us warm=350us hot=114us — real capture from the dev machine;
//    format is `cold=<N>us warm=<N>us hot=<N>us`, exact numbers WILL differ
//    on your machine/run, but expect cold to be clearly the slowest pass

// ---- Deopt trigger: unstable argument "shapes" fight the optimizer ----
// TurboFan specializes for the shapes it actually observed. A function
// called thousands of times with only numbers earns a lean numeric fast
// path. Call that SAME function with a different shape (e.g. a string) and
// the operation itself changes meaning — the kind of instability that, in a
// hot loop, discourages or undoes optimization in a real engine.
function addOne(x) {
  return x + 1;
}

for (let i = 0; i < 50000; i++) addOne(i); // monomorphic: always called with a number so far

console.log(addOne(41));
// => 42
console.log(addOne('41')); // same function, now called with a string — a different "shape"
// => 411

// '41' + 1 triggers string concatenation, not numeric addition — same call
// site, different behavior, because + is polymorphic on operand type. A
// call site that sees only numbers for 50,000 calls and then a string is
// exactly the pattern that costs real production systems JIT performance:
// the optimizer had built a fast path for "always numbers" and now has to
// handle a shape it didn't specialize for.

// ── Behind the scenes ────────────────────────────────────────
// Ignition runs and profiles first; TurboFan recompiles hot, shape-stable
// functions into optimized machine code and V8 swaps it in without your code
// knowing. Passing inconsistent argument shapes into a hot function resets
// that confidence and can trigger a deoptimization back to the slower,
// general path — a real perf cliff, not academic trivia, in long-running
// servers and tight loops.
