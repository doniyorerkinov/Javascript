# 03 · Hoisting & the TDZ

## Hook

`console.log(x); var x = 1;` prints `undefined` instead of crashing. `console.log(y); let y = 1;`
throws instead. Same-looking code, opposite behavior, and the difference is one of the most common
sources of "wait, why does JavaScript do THAT" confusion for people coming from other languages.
This lesson gives you the precise rule — not a rule of thumb — so you can predict which of the four
outcomes (`undefined`, the real value, a thrown error, or a crash) any declaration will produce
*before* you run it.

## Mental model

```
   CREATION PHASE (before any of your code runs)
   the engine scans the scope and registers every name it finds:

     var x;                 → registered, value = undefined            (usable immediately)
     function foo() {...}   → registered, value = the whole function    (usable immediately)
     let / const y;         → registered, value = <uninitialized>       (TDZ — touching it throws)
     class C {}             → registered, value = <uninitialized>       (TDZ — same as let/const)
     var bar = function(){} → `bar` registered as undefined;
                              the FUNCTION EXPRESSION on the right is NOT
                              registered at all — it's just a value,
                              assigned later like anything else

   EXECUTION PHASE (your statements, top to bottom, exactly as written)
   `= 1`, `= function(){}`, etc. — the ASSIGNMENTS — happen here, in order,
   which is the only place a `let`/`const`/`class` leaves its TDZ.
```

The Temporal Dead Zone (TDZ) is the gap, for a given `let`/`const`/`class` binding, between "the
engine registered this name exists" (creation phase) and "this line ran and gave it a real value"
(execution phase). It is *temporal* — about time, this particular run through the code — not about
position in the file.

## What the engine actually does

1. Before executing a scope's code, the engine builds that scope's lexical environment in one pass:
   - `var` declarations → registered, initialized to `undefined`.
   - Function *declarations* → registered, initialized to the complete, callable function.
   - `let`, `const`, `class` → registered, left **uninitialized** (in the TDZ) until their own
     declaration line runs.
2. The engine then runs the code, top to bottom, exactly as written (the execution phase).
3. Reaching a `var x = 1;` line assigns `1` to the already-registered `x`.
4. Reaching a `let y = 2;` (or `const`/`class`) line does two things at once: it initializes the
   binding (ending its TDZ) *and* assigns the value — before this line, `y` legally cannot be
   touched at all, not even by `typeof`.
5. A function *expression* (`var bar = function(){}` or `const bar = () => {}`) is just an ordinary
   value on the right of `=`. Whatever container it's assigned to (`var`/`let`/`const`) follows that
   container's own hoisting rule — the function itself gets no special early treatment.

## Common misconceptions

- **"Hoisting moves your code to the top of the file/function."** It doesn't move anything. It
  *registers a name* during the creation phase; the assignment on that line still only executes
  when the engine's execution phase actually reaches it (Level 5 proves this with a conditional
  `var`).
- **"`typeof` is always safe to use on a name that might not exist yet."** True only for names that
  were never declared *anywhere* in scope. A `let`/`const`/`class` name that's merely still in its
  TDZ throws on `typeof` too — the engine already knows the name exists, so it isn't the "safely
  undeclared" case at all.
- **"`class` hoists like `function` because the syntax looks similar."** It doesn't — `class` follows
  `let`'s TDZ rule. `new Thing()` before `class Thing {}` throws a ReferenceError, not "runs the
  class early."
- **"A `var` inside an `if` only exists inside that `if`, same as in most other languages."** `var`
  is function-scoped (or global-scoped at the top level), never block-scoped — it's visible for the
  whole enclosing function regardless of which `if`/`for`/`{}` block it was written inside (Level 4
  is a real bug built entirely from this misconception).
- **"Assigning a function to a variable is basically the same as a function declaration."** Only the
  *variable's* hoisting rule applies (`var` → `undefined` early; `let`/`const` → TDZ); the function
  value itself is never usable before the assignment line runs, unlike a true function declaration.

## The ladder for this lesson

| Level | File | Focus |
|---|---|---|
| 1 — New Junior | [`1-new-junior.js`](examples/1-new-junior.js) | `var` read before its line is `undefined`, not an error — and reads correctly right after. |
| 2 — Experienced Junior | [`2-experienced-junior.js`](examples/2-experienced-junior.js) | The four declaration kinds side by side (adapted from the learner's own first experiment), plus what happens when you actually *call* an un-assigned function expression. |
| 3 — Middle | [`3-middle.js`](examples/3-middle.js) | The TDZ throws a real `ReferenceError` — on plain access AND on `typeof` — and `class` shares this behavior with `let`/`const`. |
| 4 — Mid-Senior | [`4-mid-senior.js`](examples/4-mid-senior.js) | A real bug built from relying on hoisting (`var` "leaking" out of an `if`), and the declare-before-use fix. |
| 5 — Senior | [`5-senior.js`](examples/5-senior.js) | Creation phase vs execution phase, precisely — hoisting is registration, proven by a conditional `var` assignment that stays genuinely conditional. |
| 6 — Tech-Lead | [`6-tech-lead.js`](examples/6-tech-lead.js) | How `const`-first style plus rules like `no-var`/`prefer-const`/`no-use-before-define`/`block-scoped-var` turn this whole bug class into either a lint error or a loud crash. |

## Run it

```bash
node 01-how-javascript-works/03-hoisting-and-tdz/examples/1-new-junior.js
node 01-how-javascript-works/03-hoisting-and-tdz/examples/2-experienced-junior.js
node 01-how-javascript-works/03-hoisting-and-tdz/examples/3-middle.js
node 01-how-javascript-works/03-hoisting-and-tdz/examples/4-mid-senior.js
node 01-how-javascript-works/03-hoisting-and-tdz/examples/5-senior.js
node 01-how-javascript-works/03-hoisting-and-tdz/examples/6-tech-lead.js

# challenge
node 01-how-javascript-works/03-hoisting-and-tdz/challenges/1-predict-the-output.js
```

## What's next

Lesson [04 · Scope & the Scope Chain](../04-scope-and-scope-chain/) builds directly on the lexical
environment introduced here — how a name that's fully initialized still has to be *found* by
walking outward through nested scopes, and why that search is based on where code is written, not
where it's called from.
