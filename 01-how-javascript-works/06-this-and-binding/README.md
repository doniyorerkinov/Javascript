# Lesson 06 · `this` & Binding

## Hook

You've just internalized that scope is entirely lexical — decided by where code is written, never by
how it's called. `this` is the language's other big resolution mechanism, and it breaks that rule on
purpose: its value is decided almost entirely by **how a function is called**, not where it's defined.
The same function body can produce four different values of `this` depending on the call site — and
arrow functions opt out of the whole system by borrowing `this` lexically instead. This is the single
most common source of "why is `this` undefined" bugs in real codebases.

## What this lesson will cover

- The four call-site rules for a regular function: default binding, implicit binding (`obj.method()`),
  explicit binding (`call`/`apply`/`bind`), and `new` binding — and the precedence order between them.
- Why `this` inside a plain function call is `undefined` in strict mode (and the global object in
  sloppy mode) — and why that trips people up who expect it to "fall back" to something useful.
- Arrow functions: no `this` binding of their own at all — they resolve `this` the exact same way
  lesson 04 resolves any other free variable, by walking the enclosing scope chain.
- The classic bug: passing `obj.method` as a callback (`setTimeout(obj.method, 0)`, event handlers,
  `.map(obj.method)`) detaches the method from `obj`, losing implicit binding.
- Fixing that bug three ways: `.bind(obj)`, an arrow wrapper, or a class field arrow method — and the
  trade-offs between them.
- `call`, `apply`, and `bind` as explicit tools for controlling `this` on demand, plus `Function.prototype`
  internals that make them work.
- How `this` behaves inside classes, constructors, and static methods, and why `super` interacts with
  binding in its own special way.
- A review heuristic for spotting `this`-related bugs before they ship: "what is the object to the left
  of the dot at the actual call site?"

**Status:** ⚪ Planned
