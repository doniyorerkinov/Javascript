// ─────────────────────────────────────────────────────────────
// Lesson 04 · Scope & the Scope Chain   |   Level 1 — New Junior
// Concept:  A function nested inside another can read the outer function's variables.
// Run:      node 01-how-javascript-works/04-scope-and-scope-chain/examples/1-new-junior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

function outer() {
  const city = 'Tashkent';

  function inner() {
    // `inner` has no `city` of its own, but it can still read outer's.
    console.log(city);
    // => Tashkent
  }

  inner();
}

outer();

// Now the other direction: can `outer` read a variable declared INSIDE `inner`?
function outer2() {
  function inner2() {
    const secret = 'only inner2 knows this';
    console.log(secret);
    // => only inner2 knows this
  }
  inner2();

  // console.log(secret); // would crash: `secret` doesn't exist out here at all.
  console.log('outer2 cannot see secret — it was never in reach');
  // => outer2 cannot see secret — it was never in reach
}

outer2();

// ── Behind the scenes ────────────────────────────────────────
// `inner` is defined INSIDE `outer`, so when the engine looks up `city` and
// doesn't find it in inner's own scope, it checks the scope inner was
// written inside of — outer's scope — and finds it there. That "where it
// was written" relationship is fixed the moment the code is parsed, long
// before either function is ever called.
