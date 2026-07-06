# Lesson 05 · Closures

## Hook

How does a counter function keep an accurate private tally across separate calls, with no global
variable anywhere in sight? Because when a function is *created*, it doesn't just get compiled — it
keeps a live link back to the exact scope it was born in, and that scope is kept alive on the heap for
as long as anything can still reach it through that function. That bundle — a function plus a live
reference to its birth scope — is a **closure**. It's the mechanism behind private state, factories,
memoization, and one of the most common bugs asked about in interviews.

## Mental model

```
function makeCounter() {
  let count = 0;
  return function increment() {
    count += 1;
    return count;
  };
}

const counter = makeCounter();   // makeCounter() call FINISHES and returns...

  call stack (empty again)             heap
 ┌────────────────────────┐     ┌──────────────────────────────┐
 │  makeCounter() already │     │ makeCounter's environment     │
 │  popped off the stack  │     │   count: 0 → 1 → 2 ...        │
 └────────────────────────┘     │        ▲                       │
                                 │        │ kept alive because...  │
                                 │        │                          │
                                 │  increment (the closure) ──────────┘
                                 │  still holds a reference here
                                 └──────────────────────────────┘

counter();  // => 1   reads + writes the SAME retained `count`
counter();  // => 2   not reset — it's one environment, not a fresh one per call
```

The stack frame for `makeCounter()` is gone the instant it returns — that part is completely ordinary
(lesson 02). What's not ordinary is that `increment`'s environment does **not** get reclaimed, because
`counter` still points to `increment`, and `increment` still points to the environment holding `count`.

## What the engine actually does

When `makeCounter` runs, the engine creates a fresh environment record holding `count` — the same
mechanism from lesson 04. It creates the `increment` function object with an internal `[[Environment]]`
pointer to that record, fixed the moment `increment` is defined. Normally, once `makeCounter` returns
and nothing else references its environment, the garbage collector would reclaim it. But `increment`
(returned and assigned to `counter`) still holds that `[[Environment]]` reference, so the record stays
**reachable** and is not collected.

Every call to `counter()` resolves `count` the same way lesson 04 described: not in `increment`'s own
tiny scope, so the engine steps out to the retained environment record and finds it there — the exact
same binding, every single call, not a fresh copy.

## Common misconceptions

- **"The closure copies the variable's value when it's created."** No — it keeps a live reference to
  the binding. Later mutations through either the closure or (if still reachable) the outer scope are
  visible.
- **"Once the outer function returns, its variables are gone."** Only if nothing still references
  them. A returned closure is exactly the thing that keeps them alive.
- **"Every call to the returned function gets a fresh copy of the outer variable."** No, if it's the
  *same* closure instance calling into the *same* environment. Two *separate* calls to the outer
  function, though, each get their own independent environment (Level 3 and Level 5 show both sides).
- **"The classic for-loop-with-`var` bug means `var` is broken."** No — `var` behaves exactly as
  documented (function-scoped). The bug is that every iteration's callback closes over the same shared
  environment, because `var` doesn't make a new one per iteration.
- **"Closures always leak memory."** No — this is literally how private state and caches work. Leaks
  happen only when something keeps a closure reachable for longer than intended (Level 5, Level 6).

## The ladder for this lesson

1. **New Junior** — a function returned from another function still remembers that function's
   variable, even long after the outer call has finished.
2. **Experienced Junior** — the learner's own scratch experiment: `outer` returns `inner`; `inner`
   keeps reading (and mutating) the same retained `a` across three separate calls.
3. **Middle** — a private counter built purely from closures: `increment`/`decrement`/`value`, with no
   way to reach the count directly from outside.
4. **Mid-Senior** — the classic `var`-in-a-loop bug, and three real fixes (`let`, an IIFE, `.bind`) run
   side by side so you can compare all three.
5. **Senior** — what's actually retained: the environment record itself, not a snapshot — shown via
   shared vs. separate closures, plus the heap-lifetime/GC consequence of over-capturing.
6. **Tech-Lead** — real patterns built on closures (`once`, `memoize`, the module pattern) next to the
   shape of the leak anti-pattern, plus a short review checklist.

## Run it

```bash
node 01-how-javascript-works/05-closures/examples/1-new-junior.js
node 01-how-javascript-works/05-closures/examples/2-experienced-junior.js
node 01-how-javascript-works/05-closures/examples/3-middle.js
node 01-how-javascript-works/05-closures/examples/4-mid-senior.js
node 01-how-javascript-works/05-closures/examples/5-senior.js
node 01-how-javascript-works/05-closures/examples/6-tech-lead.js

# challenges
node 01-how-javascript-works/05-closures/challenges/1-private-counter.js
node 01-how-javascript-works/05-closures/challenges/2-memoize.js
```

## What's next

Scope (lesson 04) and closures (this lesson) explain how names resolve and how long their bindings can
stay alive. [Lesson 06 · `this` & Binding](../06-this-and-binding/) is next up (currently planned): a
completely separate resolution mechanism — decided by *how a function is called*, not by where it was
written — and the biggest single source of confusion once arrow functions enter the picture.
