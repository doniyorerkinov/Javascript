# Lesson 07 · Prototypes & Inheritance

## Hook

`{}.toString()` works even though you never defined `toString` on your object — so where did it come
from? Every object in JavaScript carries a hidden link to another object it can borrow properties and
methods from, and that object has its own hidden link, and so on, until the chain ends at `null`. That
chain is the **prototype chain**, and it's the real mechanism behind property lookup, `class`,
`instanceof`, and inheritance in general — `class` is sugar written on top of exactly this, not a
separate feature.

## What this lesson will cover

- The hidden `[[Prototype]]` link every object has (`Object.getPrototypeOf`, and the non-standard but
  ubiquitous `__proto__`), and how property lookup walks it — read vs write behave very differently.
- `Object.create(proto)` as the primitive that actually wires the chain together, stripped of any
  syntax sugar.
- How `function`-based "classes" worked before ES2015: `Constructor.prototype`, and what `new` actually
  does step by step (create an object, link its prototype, call the constructor with `this` bound to
  it, return the object unless the constructor returns its own object).
- `class`/`extends`/`super` as sugar over the same prototype chain — reading a `class` body and naming
  exactly what prototype-chain operations it compiles down to.
- Own properties vs inherited properties: `hasOwnProperty`, `for...in` walking the whole chain vs
  `Object.keys` only seeing own enumerable properties, and why that distinction bites people.
- Shadowing on the prototype chain: an own property "hiding" a same-named prototype property, and how
  that differs from (but rhymes with) lexical shadowing from lesson 04.
- Common pitfalls: mutating a shared prototype object and having every instance see the change;
  accidentally breaking the chain by reassigning `.prototype` after instances already exist.
- A mental model for choosing between prototypal composition, `class` syntax, and factory functions
  (which lean on closures from lesson 05 instead of the prototype chain at all).

**Status:** ⚪ Planned
