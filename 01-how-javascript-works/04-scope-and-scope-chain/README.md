# Lesson 04 · Scope & the Scope Chain

## Hook

Why can a function nested three levels deep read a variable declared far above it, but that outer
code can never reach back down into the function's own locals? And why does the answer never depend
on *who called the function* or *when*? Because JavaScript resolves every name by looking at **where
the code sits in the source text**, decided once, when the file is parsed — not by tracing the call
stack at runtime. That single idea is the scope chain, and it's the foundation the next lesson
(closures) is built directly on top of.

## Mental model

Every function (and every block, for `let`/`const`) gets its own scope — a small lookup table of the
names it owns — plus a hidden pointer back to the scope it was **written inside of**. Resolving a name
means: check my own table; not there? follow the pointer outward; repeat; reach the global scope;
still nothing? `ReferenceError`. The shape of that chain is fixed by how the source is *nested*, not by
who calls what.

```
source text (nesting = scope shape)

┌───────────────────────────────────────────┐
│ global scope           country = 'Uzbekistan'
│                                             │
│  ┌────────────────────────────────────────┐│
│  │ outer() scope        city = 'Tashkent'  ││   parent: global
│  │                                          ││
│  │  ┌───────────────────────────────────┐ ││
│  │  │ inner() scope     (no own vars)    │ ││   parent: outer
│  │  │                                     │ ││
│  │  │  console.log(city) ────────────────┼─┼┼──▶ not here → ask parent (outer)
│  │  │                                     │ ││        → found: 'Tashkent'
│  │  └───────────────────────────────────┘ ││
│  └────────────────────────────────────────┘│
└───────────────────────────────────────────┘

Lookup only ever travels OUTWARD: inner → outer → global.
It never travels inward — outer() can't see anything declared inside inner().
```

## What the engine actually does

When a function is **called**, the engine creates a fresh environment record for that call: a table
for its own bindings (parameters, `var`/`let`/`const`/function declarations — the creation phase from
lesson 03), plus an **outer environment reference**. That reference is set once, at the moment the
function was *defined* — i.e. wherever its `function` keyword sits in the source — not at the moment
it's called.

Reading an identifier triggers **identifier resolution**: look in the current environment record; if
absent, follow the outer reference; repeat until found, or until the global environment is exhausted
(`ReferenceError`). Because the outer reference is fixed at definition time, calling the same function
from a thousand different places never changes what it can see — that predictability is the whole
point of *lexical* (author-time) scope, as opposed to a hypothetical *dynamic* scope that would resolve
names based on the caller instead.

## Common misconceptions

- **"Functions see whatever variables exist when they're called."** No — they see whatever variables
  exist where they were *written*. Call site is irrelevant to scope.
- **"`var` and `let`/`const` scope the same way."** No — `var` is function-scoped (ignores block
  boundaries like `if`/`for`); `let`/`const` are block-scoped (each `{ }` is a wall).
- **"Shadowing overwrites the outer variable."** No — shadowing creates a brand-new, independent
  binding in the inner scope. The outer one is untouched and reappears once the inner scope ends.
- **"The chain can also look inward."** No — resolution is strictly outward. A scope can never reach
  into a scope nested inside it, even after that inner scope has already run.
- **"Globals are a free shortcut."** They're reachable from anywhere, which is exactly the risk —
  every reader has to rule out every other piece of code as a possible mutator.

## The ladder for this lesson

1. **New Junior** — a nested function reads a variable from its enclosing function; the reverse
   direction throws.
2. **Experienced Junior** — naming the mechanism: the *scope chain*, walked outward only, ending in a
   `ReferenceError` if nothing matches.
3. **Middle** — block scope vs function scope: a `var` leaks out of an `if` block, a `let` doesn't;
   plain shadowing of a name.
4. **Mid-Senior** — a real pitfall: accidental shadowing that silently breaks an accumulator, and an
   accidental global from a forgotten declaration — with the fix for both, and why lexical scope is
   what makes the bug findable by *reading*, not by running the program.
5. **Senior** — the lexical-environment-record model made concrete: a hand-built `{ bindings, parent }`
   chain and a `resolve()` walker, next to the real nested functions doing the same thing natively.
6. **Tech-Lead** — how the scope chain underpins the module pattern (and, next lesson, closures), plus
   a short review checklist for scope-related bugs.

## Run it

```bash
node 01-how-javascript-works/04-scope-and-scope-chain/examples/1-new-junior.js
node 01-how-javascript-works/04-scope-and-scope-chain/examples/2-experienced-junior.js
node 01-how-javascript-works/04-scope-and-scope-chain/examples/3-middle.js
node 01-how-javascript-works/04-scope-and-scope-chain/examples/4-mid-senior.js
node 01-how-javascript-works/04-scope-and-scope-chain/examples/5-senior.js
node 01-how-javascript-works/04-scope-and-scope-chain/examples/6-tech-lead.js

# challenge
node 01-how-javascript-works/04-scope-and-scope-chain/challenges/1-fix-the-shadowing-bug.js
```

## What's next

The scope chain explains how names get *resolved*. The next question is what happens to that chain
after the function that created it has already returned — that's [Lesson 05 · Closures](../05-closures/),
where a returned function keeps its birth scope alive on purpose.
