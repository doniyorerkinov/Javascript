# Lesson 09 · The Event Loop

## Hook

JavaScript runs on a single thread — one call stack, one thing happening at a time — and yet your code
handles timers, network responses, and user input without ever blocking. `console.log` order in code
mixing `setTimeout`, `Promise.then`, and plain synchronous statements famously surprises almost everyone
the first time they see it print out of the order it was written in. The event loop is the mechanism
that makes that possible and that ordering predictable, once you know the actual rule.

## What this lesson will cover

- The moving parts: the call stack, the (Node/browser) APIs that hand off async work, the **macrotask
  queue** (timers, I/O), the **microtask queue** (promise callbacks, `queueMicrotask`), and the loop that
  ties them together.
- The actual rule: the stack must be completely empty before the loop touches any queue, and **all**
  microtasks drain before the next single macrotask runs — not the other way around.
- Walking a real mixed snippet (`console.log`, `setTimeout(fn, 0)`, `Promise.resolve().then(fn)`) line by
  line against that rule, predicting the exact print order before running it.
- Why `setTimeout(fn, 0)` never means "run immediately" — it means "run after the stack is empty AND
  every pending microtask has drained," which can be a very real delay under load.
- Starvation: a microtask that keeps scheduling more microtasks can starve the macrotask queue
  (timers, I/O) indefinitely — a real production footgun.
- Where `async`/`await` fits in (a preview of lesson 10): `await` is sugar over promises, so it schedules
  through the exact same microtask queue.
- Node-specific wrinkles: `process.nextTick` runs before other microtasks; the phases of Node's actual
  event loop (timers, pending callbacks, poll, check, close) vs the simpler browser model.
- A mental checklist for predicting execution order in any async snippet, and for spotting an
  event-loop-shaped bug (a UI that "freezes," an API call that fires "too early") in code review.

**Status:** ⚪ Planned
