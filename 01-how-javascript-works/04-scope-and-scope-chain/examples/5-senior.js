// ─────────────────────────────────────────────────────────────
// Lesson 04 · Scope & the Scope Chain   |   Level 5 — Senior
// Concept:  Model the engine's mental model directly — an environment record is
//           a table of bindings plus a pointer to its parent environment.
// Run:      node 01-how-javascript-works/04-scope-and-scope-chain/examples/5-senior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// Below is a hand-built SIMULATION of what the engine keeps around for
// real (the spec calls this an "Environment Record" with an "outer
// environment reference"). Nobody writes real code like this — it exists
// here to make the invisible model visible.

function makeEnvironment(bindings, parent) {
  return { bindings, parent }; // `parent` is the "outer environment reference"
}

// resolve() is a hand-rolled version of the engine's identifier resolution
// algorithm — run for every single variable read in real JS code.
function resolve(env, name) {
  let current = env;
  while (current !== null) {
    if (Object.prototype.hasOwnProperty.call(current.bindings, name)) {
      return current.bindings[name];
    }
    current = current.parent; // step outward one link at a time
  }
  throw new ReferenceError(`${name} is not defined`);
}

const globalEnv = makeEnvironment({ country: 'Uzbekistan' }, null);
const outerEnv = makeEnvironment({ city: 'Tashkent' }, globalEnv);
const innerEnv = makeEnvironment({ street: 'Amir Temur' }, outerEnv);

console.log(resolve(innerEnv, 'street')); // found in innerEnv itself
// => Amir Temur
console.log(resolve(innerEnv, 'city')); // not in inner -> found in outer
// => Tashkent
console.log(resolve(innerEnv, 'country')); // not in inner/outer -> found in global
// => Uzbekistan

try {
  resolve(innerEnv, 'district'); // not anywhere in the chain
} catch (err) {
  console.log(err.message); // => district is not defined
}

// Now the SAME shape, written as real nested functions. The engine builds
// exactly the chain above automatically — one environment per function
// call, linked to the environment active at the spot where the function
// was DEFINED (never where it's called from).
function realGlobal() {
  const country = 'Uzbekistan';
  function realOuter() {
    const city = 'Tashkent';
    function realInner() {
      const street = 'Amir Temur';
      console.log(street, city, country);
      // => Amir Temur Tashkent Uzbekistan
    }
    realInner();
  }
  realOuter();
}
realGlobal();

// ── Behind the scenes ────────────────────────────────────────
// Every real function call creates exactly the { bindings, parent } shape
// simulated above: an Environment Record for its own declarations, plus an
// immutable outer-environment-reference fixed at DEFINITION time. Reading a
// variable is the resolve() loop, performed natively by the engine. The
// chain's shape is decided once, at parse time — calling a function from a
// thousand different places never changes which parent its environment
// points to.
