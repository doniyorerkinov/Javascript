# 02 · Execution Context & Call Stack

## Hook

"The call stack" gets name-dropped constantly — in error messages, in interview questions, in
"stack overflow" (the error, and the site named after it). This lesson makes it concrete: what
exactly gets pushed when you call a function, what an "execution context" actually contains, and
what happens when the stack runs out of room. Once this is solid, reading any stack trace — and
understanding *why* recursion can be dangerous — stops being guesswork.

## Mental model

```
   call stack grows DOWN as calls nest, unwinds back UP as they return

   first()  called
   ┌─────────────────────┐
   │ first()  execution   │  ← bottom frame, still paused mid-call
   │ context               │
   ├─────────────────────┤
   │ second() execution   │  ← pushed when first() calls second()
   │ context               │
   ├─────────────────────┤
   │ third()  execution   │  ← pushed when second() calls third() — TOP
   │ context   (running)  │     of the stack = what's executing RIGHT NOW
   └─────────────────────┘

   each execution context bundles:
     • variable environment (its own `var`/`let`/`const` bindings)
     • the `this` binding for THIS call
     • a link to the outer (lexical) scope

   third() returns → its context pops → second() resumes exactly where it
   paused → second() returns → its context pops → first() resumes → …
```

Two different execution contexts exist in this language: the single **global** one (created once,
for top-level code) and a **function** one (created fresh, every single time a function is called —
call the same function twice and you get two independent contexts).

## What the engine actually does

Every execution context — global or function — is built in two phases, in this order:

1. **Creation phase** (before any of "your" code in that context runs):
   - `var` declarations are registered and initialized to `undefined`.
   - Function *declarations* are registered and are immediately, fully callable.
   - `this` is determined for this specific call (how the function was invoked decides it).
   - A reference to the outer scope is wired up (the scope chain — Lesson 04).
2. **Execution phase**: your statements actually run, top to bottom, in order.

Calling a function pushes a **new** execution context onto the call stack, on top of whichever
context was already running (which is now paused, not gone). The call stack is Last-In-First-Out:
the most recently pushed context is always the one currently executing, and it must fully finish
(return) before the one beneath it can resume. Recursion is just a function repeatedly calling
itself, each call getting its own fresh context stacked on top of the last — which is exactly why
recursion depth is bounded by how much room the call stack has.

## Common misconceptions

- **"The call stack is just a list of function names."** It's a stack of *execution contexts* —
  each one carries its own variables, its own `this`, and a link to its outer scope, not just a
  label.
- **"A stack overflow means my program hung."** It doesn't hang — V8 detects the stack limit and
  throws a real, catchable `RangeError`. An uncaught one crashes the process; a caught one doesn't.
- **"If I write recursion as a tail call, it's safe at any depth."** The ES2015 spec *permits*
  engines to optimize proper tail calls so they reuse a frame instead of growing the stack — but V8
  (Chrome, Node) never shipped it. Writing "tail-call shaped" recursion does not protect you here.
- **"Recursion is inherently bad / inherently fine."** Neither. The real question is whether the
  recursion's depth is bounded by something you control, or by the size of whatever data shows up
  at runtime (Level 4 makes this concrete with an array-sum example).
- **"Stack traces are just noise to scroll past to find `at Object.<anonymous>`."** A trace is a
  literal, ordered map of how execution got to the failing line — frame 1 is the exact throw site,
  and each line below it is "called by," read top to bottom.

## The ladder for this lesson

| Level | File | Focus |
|---|---|---|
| 1 — New Junior | [`1-new-junior.js`](examples/1-new-junior.js) | Nested calls push/pop the stack — enter order and exit order mirror each other. |
| 2 — Experienced Junior | [`2-experienced-junior.js`](examples/2-experienced-junior.js) | Naming it: "execution context," its creation phase vs execution phase, and how `this` gets bound for a call. |
| 3 — Middle | [`3-middle.js`](examples/3-middle.js) | Unbounded recursion overflows the stack — a real, catchable `RangeError`, not a hang. |
| 4 — Mid-Senior | [`4-mid-senior.js`](examples/4-mid-senior.js) | Recursion depth tied to real input size is a production risk; the iterative rewrite uses one frame regardless of size. |
| 5 — Senior | [`5-senior.js`](examples/5-senior.js) | What a stack frame conceptually holds, proven via a captured `Error().stack`; why proper-tail-call optimization doesn't save you in V8. |
| 6 — Tech-Lead | [`6-tech-lead.js`](examples/6-tech-lead.js) | Reading a real stack trace fast: frame order, `Error.stackTraceLimit`, and reviewer heuristics for triaging one. |

## Run it

```bash
node 01-how-javascript-works/02-execution-context-and-call-stack/examples/1-new-junior.js
node 01-how-javascript-works/02-execution-context-and-call-stack/examples/2-experienced-junior.js
node 01-how-javascript-works/02-execution-context-and-call-stack/examples/3-middle.js
node 01-how-javascript-works/02-execution-context-and-call-stack/examples/4-mid-senior.js
node 01-how-javascript-works/02-execution-context-and-call-stack/examples/5-senior.js
node 01-how-javascript-works/02-execution-context-and-call-stack/examples/6-tech-lead.js

# challenge
node 01-how-javascript-works/02-execution-context-and-call-stack/challenges/1-hand-trace-order.js
```

## What's next

Lesson [03 · Hoisting & the TDZ](../03-hoisting-and-tdz/) zooms into the creation phase you just met
here — exactly what gets registered for `var`, `let`, `const`, function declarations, and function
expressions before your code runs, and why some of them throw if you touch them too early.
