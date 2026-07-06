# Lesson 04 challenges

## 1. Fix the shadowing bug

`applyDiscount` is supposed to give members a 20% discount instead of the default 5%, but a scoping
mistake means members never actually get it — the function always returns the 5%-off price. Find the
accidental shadowing and fix it so the function returns the intended discounted price for both members
and non-members, without changing the function's signature.

Run the starter first and see the wrong value with your own eyes, then fix it and compare against
`solutions/1-fix-the-shadowing-bug.solution.js`.

```bash
node 01-how-javascript-works/04-scope-and-scope-chain/challenges/1-fix-the-shadowing-bug.js
```
