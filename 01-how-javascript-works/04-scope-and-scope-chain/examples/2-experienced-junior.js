// ─────────────────────────────────────────────────────────────
// Lesson 04 · Scope & the Scope Chain   |   Level 2 — Experienced Junior
// Concept:  Name it: the SCOPE CHAIN. Lookup walks outward, one direction only.
// Run:      node 01-how-javascript-works/04-scope-and-scope-chain/examples/2-experienced-junior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

const country = 'Uzbekistan'; // lives in the GLOBAL (module-top) scope

function outer() {
  const city = 'Tashkent'; // lives in outer's scope

  function inner() {
    // inner's scope chain, in lookup order: inner -> outer -> global
    console.log(city); // not in inner -> found in outer
    // => Tashkent
    console.log(country); // not in inner, not in outer -> found in global
    // => Uzbekistan
  }

  inner();
}

outer();

// The chain only travels OUTWARD. A scope can never reach back down into a
// scope nested inside it — even one that already finished running.
function tryLookInward() {
  function helper() {
    const localOnly = 'trapped inside helper';
    return localOnly;
  }
  helper();

  try {
    console.log(localOnly); // `localOnly` was never declared out here at all
  } catch (err) {
    console.log(err instanceof ReferenceError); // => true
    console.log(err.message); // => localOnly is not defined
  }
}

tryLookInward();

// ── Behind the scenes ────────────────────────────────────────
// Every function has a scope chain: an ordered list of environments to
// search, starting with its own and ending at global. Resolving a name
// means walking that list outward until a binding turns up, or the chain
// runs out (ReferenceError). There is no "inward" entry in that list at
// all — helper's scope isn't reachable from tryLookInward, so `localOnly`
// was never even a candidate.
