# Lesson 11 · Memory & Garbage Collection

## Hook

You've never written `free()` or `delete` (well — almost never) in JavaScript, and yet memory mostly
just works. That's because the engine is constantly deciding, in the background, what's still
**reachable** from your running program and quietly reclaiming everything that isn't. This lesson names
that mechanism directly — and revisits lesson 05's closure-retention example with the actual vocabulary
(the heap, reachability, mark-and-sweep) needed to reason about real memory leaks instead of just
suspecting them.

## What this lesson will cover

- Stack vs heap, precisely: primitives and references live on the stack per call frame (lesson 02);
  objects, arrays, functions, and closures' environment records live on the heap.
- **Reachability** as the actual definition of "alive" in JS — not reference counting, not scope ending
  — a value is kept only if it's reachable from a *root* (globals, the current call stack, active
  closures).
- Mark-and-sweep in outline: the collector marks everything reachable from the roots, then sweeps
  (reclaims) everything left unmarked — and why this correctly handles reference cycles that naive
  reference-counting garbage collectors get wrong.
- Revisiting lesson 05, Level 5's closure example with this lesson's vocabulary: why a small retained
  closure can keep a much larger object graph reachable, and therefore un-collectable.
- Common real-world leak shapes: forgotten event listeners/timers, growing caches with no eviction,
  detached DOM nodes still referenced from JS (browser-specific, but the shape recurs everywhere), and
  accidental globals from lesson 04.
- `WeakMap`/`WeakSet` and `WeakRef`: how "weak" references let the collector reclaim a value even while
  something still points to it, and the narrow cases where that's actually the right tool.
- How to actually look for a leak: heap snapshots and comparing retained size across snapshots (dev
  tools / `--inspect`), rather than guessing from reading code alone.
- A review heuristic: for every subscription, timer, or cache entry created, is there a matching
  teardown path — and does anything long-lived hold a reference longer than it needs to?

**Status:** ⚪ Planned
