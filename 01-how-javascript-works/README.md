# Topic 01 · How JavaScript Works Behind the Scenes

This topic builds an accurate mental model of **the JavaScript execution model** — the machinery that
turns your source text into running behavior. Once you have it, the language stops feeling like a bag
of quirks and starts feeling like a system you can reason about.

We follow the path a line of code takes through the engine:

```
   your source code
        │
        ▼
   ┌─────────┐   parse    ┌─────┐  compile  ┌──────────┐  run
   │  PARSER │ ─────────▶ │ AST │ ────────▶ │ BYTECODE │ ─────▶  effects
   └─────────┘            └─────┘           └──────────┘
                                                 │
              ┌──────────────────────────────────┴───────────────────┐
              │  while running, the engine manages…                   │
              │   • the CALL STACK   (what's executing right now)     │
              │   • the MEMORY HEAP  (where objects live)             │
              │   • the SCOPE CHAIN  (what names resolve to)          │
              │   • the EVENT LOOP   (what runs next, and when)       │
              └───────────────────────────────────────────────────────┘
```

Each lesson is a small, self-contained folder: read its `README.md`, then run the graded examples
(`1-new-junior.js` … `6-tech-lead.js`) and try the challenges. See [../LEVELS.md](../LEVELS.md) for
what the levels mean and [../CLAUDE.md](../CLAUDE.md) for how the material is built.

---

## Lessons

| # | Lesson | What you'll be able to reason about | Status |
|---|--------|-------------------------------------|--------|
| 01 | [Engine & Runtime](01-engine-and-runtime/) | What "runs" your JS: parser → AST → bytecode → JIT; the call stack, the heap, and the runtime around the engine. | 🟢 Full |
| 02 | [Execution Context & Call Stack](02-execution-context-and-call-stack/) | How each function call sets up an environment, and how the stack tracks "where am I". | 🟢 Full |
| 03 | [Hoisting & the TDZ](03-hoisting-and-tdz/) | Why `var` is `undefined` before its line but `let` throws — the creation phase. | 🟢 Full |
| 04 | [Scope & the Scope Chain](04-scope-and-scope-chain/) | Why names resolve based on *where code is written*, not where it's called. | 🟢 Full |
| 05 | [Closures](05-closures/) | How a function keeps its birthplace alive — privacy, factories, and the classic loop bug. | 🟢 Full |
| 06 | [`this` & Binding](06-this-and-binding/) | The four rules that decide what `this` is, and why arrow functions differ. | ⚪ Planned |
| 07 | [Prototypes & Inheritance](07-prototypes-and-inheritance/) | The prototype chain behind objects and `class`. | ⚪ Planned |
| 08 | [Type Coercion & Equality](08-type-coercion-and-equality/) | What `==` really does and why `[] + {}` is what it is. | ⚪ Planned |
| 09 | [The Event Loop](09-the-event-loop/) | How single-threaded JS runs async work — stack, queues, microtasks. | ⚪ Planned |
| 10 | [Async Under the Hood](10-async-under-the-hood/) | Callbacks → promises → `async/await`, and how they schedule. | ⚪ Planned |
| 11 | [Memory & Garbage Collection](11-memory-and-garbage-collection/) | Stack vs heap, reachability, mark-and-sweep, and leaks. | ⚪ Planned |

**Suggested order:** top to bottom. Lessons 02–05 build directly on each other (context → hoisting →
scope → closures), so resist skipping.

---

## Run it

```bash
# a single example
node 01-how-javascript-works/01-engine-and-runtime/examples/1-new-junior.js

# a challenge (try before opening solutions/)
node 01-how-javascript-works/03-hoisting-and-tdz/challenges/1-predict-the-output.js
```
