# 01 · Engine & Runtime

## Hook

Every JS mental model you'll build in this course — hoisting, scope, closures, `this`, the event
loop — sits on top of one machine: **the engine that runs your source code, and the runtime that
embeds it.** Before any of those topics make sense, you need a straight answer to the most basic
question there is: *what actually happens between me hitting save and my `console.log` printing?*
This lesson answers that, and gives you the vocabulary (engine vs runtime, call stack vs heap) every
later lesson assumes you already have.

## Mental model

```
   your source code
        │
        ▼
   ┌─────────┐   parse    ┌─────┐  compile  ┌──────────┐   run
   │  PARSER │ ─────────▶ │ AST │ ────────▶ │ BYTECODE │ ──────▶  effects
   └─────────┘            └─────┘  (Ignition) └──────────┘
                                                    │
                                     called a lot, shapes stable?
                                                    ▼
                                          ┌───────────────────┐
                                          │  TurboFan compiles │
                                          │  optimized machine │
                                          │  code, V8 swaps it │
                                          │  in transparently  │
                                          └───────────────────┘

   while any of this runs, the ENGINE (V8) maintains:
     ┌───────────────────┐        ┌───────────────────┐
     │   CALL STACK       │        │   MEMORY HEAP      │
     │ one frame per      │        │ objects, arrays,   │
     │ in-progress call — │        │ functions live     │
     │ strictly LIFO,     │        │ here; variables    │
     │ strictly one thing │        │ just hold          │
     │ running at a time  │        │ references to it   │
     └───────────────────┘        └───────────────────┘

   the RUNTIME = the engine + whatever HOST embeds it:
     Node   → engine + libuv + `process`/fs/timers + callback & microtask queues
     Browser → engine + DOM + `window`/`fetch`/rAF + its own queues
```

The engine only ever does one thing at a time, on one call stack. Everything that *feels*
concurrent — timers, I/O, promises resolving "later" — is the **host runtime** scheduling work to
run on that same single stack once it's empty, not the engine doing two things at once.

## What the engine actually does

1. **Parse** — your source text is tokenized and turned into an AST (abstract syntax tree), a
   structural representation of the code.
2. **Compile to bytecode** — V8's baseline compiler, **Ignition**, turns the AST into bytecode and
   starts executing it immediately. Nothing waits for "full compilation" the way C or Java might.
3. **Profile while running** — Ignition tracks how each function is actually called: how often, and
   with what argument *shapes* (types, object layouts).
4. **Optimize the hot paths** — if a function is called enough times with stable shapes, **TurboFan**
   compiles an optimized machine-code version and V8 swaps it in mid-program. If the shapes later
   destabilize, V8 can deoptimize back to the safer, slower path.
5. **Manage the call stack** — every function call pushes a frame; returning pops it. The stack is
   how the engine knows "where am I right now" and "where do I go back to."
6. **Manage the heap** — anything that isn't a small, fixed-size primitive (objects, arrays,
   functions) is allocated on the heap; a variable holding one only holds a reference to it.
7. **Hand off to the host when asked** — `setTimeout`, file reads, network calls, and promise
   scheduling are not engine features; they're **runtime** features the host (Node/libuv, or a
   browser) provides and hooks back into the engine's call stack later, once it's empty.

## Common misconceptions

- **"JavaScript can do two things at once."** No — one engine, one call stack, one thing running at
  a time. What looks concurrent is the host runtime queueing work for later turns on that same
  stack (Lesson 09 covers exactly how).
- **"`setTimeout(fn, 0)` runs immediately."** It runs *as soon as possible after* the current call
  stack is completely empty — which is never "immediately" if there's still synchronous code ahead
  of it.
- **"Objects are passed by reference; primitives are passed by ‘value or reference’ depending on
  the function."** Primitives are always copied by value. Objects are always copied by reference
  — but the *reference itself* is what gets copied, which is why mutating through it is visible
  everywhere, while reassigning it is not (Level 4 makes this concrete).
- **"The engine either interprets code, or compiles it — pick one."** V8 does both, in stages:
  interpret first for immediate correctness (Ignition), then optimize the parts that are actually
  hot (TurboFan), with the ability to fall back if assumptions stop holding.
- **"JavaScript" and "Node" are the same thing.** V8 (the engine) also powers Chrome. Node is one
  *runtime* that embeds V8 and bolts on host APIs like `process` and `fs`; a browser is a different
  runtime embedding the same kind of engine with a different set of host APIs.

## The ladder for this lesson

| Level | File | Focus |
|---|---|---|
| 1 — New Junior | [`1-new-junior.js`](examples/1-new-junior.js) | Code runs top to bottom, one thing at a time — even once functions start calling other functions. |
| 2 — Experienced Junior | [`2-experienced-junior.js`](examples/2-experienced-junior.js) | Naming the pieces: engine vs runtime, call stack vs heap, using `process`/`setTimeout` as concrete host-API examples. |
| 3 — Middle | [`3-middle.js`](examples/3-middle.js) | One call stack means synchronous work blocks everything after it — including a scheduled timer callback. |
| 4 — Mid-Senior | [`4-mid-senior.js`](examples/4-mid-senior.js) | Primitives copy by value into a new stack frame; objects share a heap allocation through copied references. |
| 5 — Senior | [`5-senior.js`](examples/5-senior.js) | Observing JIT warm-up with `process.hrtime`, plus how unstable argument shapes can defeat/undo optimization. |
| 6 — Tech-Lead | [`6-tech-lead.js`](examples/6-tech-lead.js) | The reusable mental model, `process`/`node --print` as the runtime's visible surface, and code-review heuristics. |

## Run it

```bash
node 01-how-javascript-works/01-engine-and-runtime/examples/1-new-junior.js
node 01-how-javascript-works/01-engine-and-runtime/examples/2-experienced-junior.js
node 01-how-javascript-works/01-engine-and-runtime/examples/3-middle.js
node 01-how-javascript-works/01-engine-and-runtime/examples/4-mid-senior.js
node 01-how-javascript-works/01-engine-and-runtime/examples/5-senior.js
node 01-how-javascript-works/01-engine-and-runtime/examples/6-tech-lead.js

# challenge
node 01-how-javascript-works/01-engine-and-runtime/challenges/1-sync-blocks-the-stack.js
```

## What's next

Lesson [02 · Execution Context & Call Stack](../02-execution-context-and-call-stack/) zooms into the
call stack you just met here — what exactly gets pushed onto it per call, what a "creation phase"
sets up before your code even runs, and what happens when the stack runs out of room.
