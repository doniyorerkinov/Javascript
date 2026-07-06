# Challenges · Engine & Runtime

## 1. Does synchronous work block the next log? (predict-the-output)

File: [`1-sync-blocks-the-stack.js`](1-sync-blocks-the-stack.js)

The starter schedules a `setTimeout(..., 0)` callback in between two synchronous
statements, one of which does a modest amount of computation.

**Before running it:**

1. Write down the exact order you expect the five numbered logs to print.
2. Write down *why* — specifically, what has to be true about the call stack
   for the timer callback to run where you think it runs.
3. Only then run it:
   ```bash
   node 01-how-javascript-works/01-engine-and-runtime/challenges/1-sync-blocks-the-stack.js
   ```
4. Compare against your prediction, then open
   [`solutions/1-sync-blocks-the-stack.solution.js`](solutions/1-sync-blocks-the-stack.solution.js)
   for the full mechanical explanation.

If your prediction put the timer callback anywhere except *last*, you're not
alone — it's the single most common mental-model bug for people moving from
"JS has async stuff" to "JS has exactly one call stack, and a queued callback
can't run until that stack is completely empty."
