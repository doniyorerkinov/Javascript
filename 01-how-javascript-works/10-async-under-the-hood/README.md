# Lesson 10 · Async Under the Hood

## Hook

Callbacks, `.then()` chains, and `async`/`await` all look like completely different styles of code —
but underneath, they're the same event-loop machinery from lesson 09 wearing three different outfits.
Once you can mentally "de-sugar" an `async function` back into the promise chain (and the promise chain
back into the callback-passing) it's actually built from, async code stops being a special category you
reason about differently, and becomes just... more code, on the same call stack and the same queues.

## What this lesson will cover

- The callback era and its real failure mode: "callback hell" / the pyramid of doom, and the specific
  problem promises were designed to solve (composability, error propagation, avoiding nested pyramids).
- The `Promise` state machine: pending → fulfilled/rejected, exactly once, and why a settled promise's
  handlers are guaranteed to run even if attached late.
- `.then`/`.catch`/`.finally` chaining, and the rule that each `.then()` returns a NEW promise — so
  chains compose instead of nesting, and errors propagate downward until caught.
- `Promise.all`, `Promise.race`, `Promise.allSettled`, `Promise.any` — what each one actually waits for
  and how each one fails, with the real use case for each.
- `async`/`await` as syntax sugar over promises: an `async function` always returns a promise, and
  `await` pauses that function (not the whole program) until the awaited promise settles.
- Error handling with `async`/`await` (`try`/`catch`) mapped directly back to `.catch()`, so both mental
  models stay compatible instead of feeling like separate systems.
- Sequential vs concurrent awaiting: why `await`ing three things one after another in a loop is
  slower than starting all three first and awaiting together — a real performance pitfall.
- Common bugs: forgetting to `return` a promise chain inside another function, an unhandled promise
  rejection, and mixing callback-style APIs with promise-style code without promisifying first.

**Status:** ⚪ Planned
