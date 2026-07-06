// ─────────────────────────────────────────────────────────────
// Lesson 01 · Engine & Runtime   |   Level 6 — Tech-Lead
// Concept:  A reusable mental model for "what runs my code", how `process`
//           and `node --print` expose the runtime from outside your file,
//           and reviewer heuristics for engine/runtime bugs.
// Run:      node 01-how-javascript-works/01-engine-and-runtime/examples/6-tech-lead.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// ---- The reusable mental model (teach this to the next junior) --------
//   source text
//     -> PARSER builds an AST
//     -> Ignition compiles the AST to BYTECODE and starts running it
//     -> TurboFan optimizes hot, shape-stable bytecode into machine code
//   while running, the ENGINE manages:
//     -> the CALL STACK   (one frame per in-progress call — synchronous)
//     -> the MEMORY HEAP  (objects/arrays/functions; variables hold refs)
//   the RUNTIME is the engine PLUS a host:
//     -> Node adds libuv, `process`, timers, fs, the event loop's queues
//     -> a browser adds the DOM, `window`, `fetch`, rAF instead
// Same engine can power very different runtimes — that's the layer split
// worth internalizing before touching hoisting, scope, or async at all.

// ---- `process`: the runtime surface visible from inside your code ------
console.log(typeof process.version, typeof process.platform, typeof process.arch);
// => string string string

console.log(process.platform === 'win32' || process.platform === 'linux' || process.platform === 'darwin');
// => true

// ---- `node --print`: the SAME runtime surface, visible from the shell --
// `node --print "process.version"` (or `node -p ...`) evaluates an
// expression and prints the result — no file needed. It's the same
// `process` object this file already used, just queried from outside.
// Proven below by spawning it and comparing against this process's own
// version: same Node install, so they must agree.
const { execSync } = require('node:child_process');
const versionFromShell = execSync('node --print "process.version"').toString().trim();
console.log(versionFromShell === process.version);
// => true

// ---- Reviewer heuristics: engine/runtime bugs to flag in code review ---
// 1. "This runs instantly after the async call" — check whether the async
//    call is a real host API (timer/I/O/promise microtask) or accidental
//    synchronous work; only a genuinely queued callback yields the stack.
// 2. A function mutates a passed-in object AND the caller didn't expect
//    that — the bug is reference sharing (Level 4), not a language quirk;
//    look for whether the intent was to clone before mutating.
// 3. A hot loop or hot path takes an argument whose type/shape varies call
//    to call (numbers sometimes, strings other times; objects with
//    different key sets) — flag it even if correct, because it fights the
//    optimizer (Level 5) in a way that only shows up under real load.
// 4. Someone blames "JavaScript is slow/async is broken" for something that
//    is actually just a long synchronous computation blocking the one call
//    stack (Level 3) — the fix is usually chunking the work or moving it
//    off-thread (worker_threads), not adding more callbacks.
// 5. When debugging "engine vs runtime" confusion, reproduce with the
//    smallest snippet that has NO host APIs at all (no timers, no fs, no
//    fetch) — if the bug survives, it's the engine/language; if it
//    disappears, the host runtime is involved.

// ── Behind the scenes ────────────────────────────────────────
// Everything above is one model applied at three altitudes: the engine
// (parse/compile/optimize + stack/heap), the runtime (engine + host APIs +
// queues), and the review lens (which of those two layers actually owns the
// bug you're looking at). `process` and `node --print` aren't special APIs
// to memorize — they're just the most direct window Node gives you onto the
// runtime layer you've been reasoning about all lesson.
