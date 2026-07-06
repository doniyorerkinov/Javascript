# Lesson 05 challenges

## 1. Private counter

Build `createCounter(start)` so its internal count is only reachable through `increment()`,
`decrement()`, and `value()` — never as a direct property on the returned object. `decrement()` should
never take the count below `0`.

```bash
node 01-how-javascript-works/05-closures/challenges/1-private-counter.js
```

## 2. `memoize(fn)`

Build `memoize(fn)`, given a pure, single-argument function `fn`. The returned function should cache
results by argument in a closure, so calling it twice with the same argument only runs the original
`fn` once.

```bash
node 01-how-javascript-works/05-closures/challenges/2-memoize.js
```

Check your work against `solutions/1-private-counter.solution.js` and `solutions/2-memoize.solution.js`
once you've had a real attempt.
