# Lesson 08 · Type Coercion & Equality

## Hook

`[] + {}` produces `"[object Object]"`, `[] == false` is `true`, and `NaN === NaN` is `false` — none of
this is random. JavaScript is loosely typed on purpose, and every one of these results falls out of a
small set of documented conversion rules the engine runs every time values of different types meet.
Once you know the actual algorithm behind `==`, none of the "JavaScript is weird" one-liners are
surprising anymore — they're just the spec, applied mechanically.

## What this lesson will cover

- The difference between a *type* and a *coercion*: implicit (`==`, `+`, template literals, `if`
  conditions) vs explicit (`Number(x)`, `String(x)`, `Boolean(x)`).
- The abstract operations behind it: `ToPrimitive`, `ToNumber`, `ToString`, `ToBoolean` — and the actual
  step-by-step algorithm `==` runs (not "it's just magic"), including why `null == undefined` but
  `null == 0` is `false`.
- Why `===` skips all of that and compares type-then-value directly — and why it's the sane default.
- The truthy/falsy list from memory (`0`, `""`, `null`, `undefined`, `NaN`, `false` — and nothing else),
  and where people get tripped up (`"0"`, `[]`, `{}` are all truthy).
- `NaN`'s broken self-equality and why `Number.isNaN`/`Object.is` exist to work around it.
- `[] + []`, `[] + {}`, `{} + []` walked through `ToPrimitive` step by step, so the "weird" outputs stop
  being weird.
- `Object.is` vs `===` vs `==`: the three-way comparison table and the (rare) cases where they diverge.
- A practical review heuristic: which coercions are fine to rely on (template literals, `if (value)`)
  and which are footguns worth banning in a style guide (`==` with mixed types).

**Status:** ⚪ Planned
