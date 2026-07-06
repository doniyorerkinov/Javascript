# Challenges · Execution Context & Call Stack

## 1. Hand-trace a nested call order

File: [`1-hand-trace-order.js`](1-hand-trace-order.js)

Four small order-processing functions call each other:
`validateOrder` → `calculateTotal` → (`applyTax` then `applyDiscount`).

**Before touching the code:**

1. On paper (or in a comment), write out the order you think each function
   is *entered* and *exited* in, given the call at the bottom of the file.
2. Then edit the file: add `console.log('enter <name>')` as the first line
   of each function, and `console.log('exit <name>')` as the last line
   before each `return`.
3. Run it and compare the printed order against your hand-traced prediction:
   ```bash
   node 01-how-javascript-works/02-execution-context-and-call-stack/challenges/1-hand-trace-order.js
   ```
4. Check your work against
   [`solutions/1-hand-trace-order.solution.js`](solutions/1-hand-trace-order.solution.js).

The point isn't the arithmetic — it's noticing that "enter" order and "exit"
order are mirror images of each other, and being able to say *why* before you
run a single line.
