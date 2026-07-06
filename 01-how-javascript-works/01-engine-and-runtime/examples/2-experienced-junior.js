// ─────────────────────────────────────────────────────────────
// Lesson 01 · Engine & Runtime   |   Level 2 — Experienced Junior
// Concept:  Naming the pieces — ENGINE (parses & runs JS) vs RUNTIME (engine
//           + host APIs), and CALL STACK (execution) vs HEAP (storage).
// Run:      node 01-how-javascript-works/01-engine-and-runtime/examples/2-experienced-junior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// The ENGINE (V8, in Node) is the program that parses your source into an
// AST, compiles it to bytecode, and executes that bytecode. It owns two
// things you'll keep coming back to all course long:
//   • the CALL STACK — tracks which function is currently running
//   • the MEMORY HEAP — stores objects, arrays, functions (anything not a
//     small primitive living directly in a stack frame)

function pushesAFrame() {
  console.log('running inside pushesAFrame — this frame sits on the call stack');
  // => running inside pushesAFrame — this frame sits on the call stack
}

pushesAFrame(); // engine pushes a frame for this call, runs it, then pops it

// An object literal is allocated on the HEAP. The variable `user` just holds
// a reference (an address) pointing at that heap location — it does not
// hold the object itself.
const user = { name: 'Ada', role: 'engineer' };
console.log(typeof user);
// => object

// The RUNTIME is bigger than the engine: it's the engine PLUS whatever host
// environment embeds it. In Node, that host adds APIs the engine itself
// knows nothing about — timers, the filesystem, `process`. V8 has no idea
// what setTimeout is; Node bolts it on.
console.log(typeof setTimeout);
// => function
console.log(typeof process);
// => object

// `process` is Node's host object — it doesn't exist in a browser runtime,
// which instead hosts `window`/`document`. Same engine (V8 powers both
// Node and Chrome), different runtime, because the host APIs differ.
console.log(process.release.name);
// => node

// ── Behind the scenes ────────────────────────────────────────
// "The engine" = parser + bytecode compiler + the call stack + the heap.
// "The runtime" = the engine embedded in a host (Node/libuv, or a browser)
// that hands it extra objects and queues. Confusing the two is why people
// say "JavaScript has setTimeout" — it doesn't; the host runtime does.
