// ─────────────────────────────────────────────────────────────
// Challenge 1 · Hoisting & the TDZ — The predict-the-output gauntlet
// Run:  node 01-how-javascript-works/03-hoisting-and-tdz/challenges/1-predict-the-output.js
// ─────────────────────────────────────────────────────────────
//
// For EACH numbered checkpoint below, write your prediction (the printed
// value, or the error's name if you think it throws) before running the
// file. Some checkpoints are already wrapped in try/catch because they ARE
// expected to throw — your job is predicting the error type, not avoiding
// the try/catch.

// TODO: your 7 predictions, before you run anything —
// 1: ____   2: ____   3: ____   4: ____   5: ____   6: ____   7: ____

console.log('1:', typeof a);
var a = 1;

try {
  console.log('2:', b);
} catch (err) {
  console.log('2:', err.constructor.name);
}
let b = 2;

console.log('3:', typeof greet);
function greet() {
  return 'hi';
}

try {
  console.log('4:', sayHi());
} catch (err) {
  console.log('4:', err.constructor.name);
}
var sayHi = function () {
  return 'hi from an expression';
};

try {
  console.log('5:', typeof c);
} catch (err) {
  console.log('5:', err.constructor.name);
}
const c = 3;

console.log('6:', greet());

try {
  new Thing();
} catch (err) {
  console.log('7:', err.constructor.name);
}
class Thing {}
