// ─────────────────────────────────────────────────────────────
// Lesson 05 · Closures   |   Level 5 — Senior
// Concept:  A closure retains the ENVIRONMENT RECORD itself, not a snapshot —
//           and that has real heap-lifetime consequences.
// Run:      node 01-how-javascript-works/05-closures/examples/5-senior.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// Two closures created in the SAME call share the SAME environment record,
// so they observe each other's writes — proof it's a live reference, not a
// per-closure copy.
function makePair() {
  let shared = 0;
  return {
    setFromA(value) { shared = value; },
    readFromB() { return shared; },
  };
}

const pair = makePair();
pair.setFromA(42);
console.log(pair.readFromB()); // read through a DIFFERENT closure, same record
// => 42

// Two SEPARATE calls to makePair each get their OWN environment record —
// no sharing across calls.
const pairOne = makePair();
const pairTwo = makePair();
pairOne.setFromA(1);
pairTwo.setFromA(2);
console.log(pairOne.readFromB(), pairTwo.readFromB()); // independent records
// => 1 2

// HEAP LIFETIME: `getId` only ever reads `id`, but `id` and `hugeReport`
// are declared in the SAME environment record — so keeping `getId` alive
// can keep the WHOLE record, including `hugeReport`, reachable, even though
// getId never touches it. This is the shape of a real closure-caused
// memory leak: one small retained function pinning a much bigger structure.
function makeIdGetter(report) {
  const hugeReport = report; // pretend this is a large parsed payload
  const id = hugeReport.id;
  return function getId() {
    return id; // only reads `id`... but shares an environment with hugeReport
  };
}

const getId = makeIdGetter({ id: 'r-001', bodyPreview: 'lots of retained text' });
console.log(getId());
// => r-001

// MITIGATION: narrow what the closure CAN reach by copying only what's
// needed into its own tiny scope, so nothing else stays reachable through it.
function makeIdGetterNarrow(report) {
  const id = report.id; // only `id` ever enters this function's environment
  return function getIdNarrow() {
    return id;
  };
}
console.log(makeIdGetterNarrow({ id: 'r-002', bodyPreview: 'lots of retained text' })());
// => r-002

// ── Behind the scenes ────────────────────────────────────────
// A closure's [[Environment]] points at a whole environment record, not at
// individual variables — so keeping ONE closure alive can keep EVERYTHING
// declared alongside its captured variable reachable, and therefore
// un-collectable by the garbage collector, for as long as that closure
// exists. Some engines optimize simple cases away, but never rely on
// that — write code that only captures what it actually needs.
