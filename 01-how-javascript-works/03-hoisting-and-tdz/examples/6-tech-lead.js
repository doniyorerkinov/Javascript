// ─────────────────────────────────────────────────────────────
// Lesson 03 · Hoisting & the TDZ   |   Level 6 — Tech-Lead
// Concept:  const-first style + a couple of standard lint rules turn
//           hoisting/TDZ bugs (Level 4) into either compile-time lint
//           errors or immediate, loud runtime ReferenceErrors — never a
//           silent `undefined` sneaking downstream.
// Run:      node 01-how-javascript-works/03-hoisting-and-tdz/examples/6-tech-lead.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

// ---- Why `const`-first style is a bug-class eliminator -------------------
// Default to `const`. Reach for `let` only when a binding must be
// reassigned. Never reach for `var`. That single habit removes an entire
// category of the Level 4 bug automatically:
//   • `const`/`let` are block-scoped, so a binding declared inside an `if`
//     genuinely does NOT exist outside it — no more "accidentally usable
//     outside its block" surprises.
//   • `const`/`let` are TDZ-guarded, so using one before its line is a loud
//     ReferenceError, not a quiet `undefined`. A bug that used to surface
//     as bad DATA now surfaces as a crash you notice in testing.

function getDiscountConstFirst(isVip) {
  if (isVip) {
    const discount = 0.2; // block-scoped: this name only exists in here
    return discount;
  }
  return 0; // every path returns a real number, on purpose, not by accident
}

console.log(getDiscountConstFirst(true));
// => 0.2
console.log(getDiscountConstFirst(false));
// => 0

try {
  // Proving the block-scoping claim: `discount` genuinely does not exist
  // out here — this isn't just a style preference, it's an enforced fact.
  console.log(discount);
} catch (err) {
  console.log(err.constructor.name + ':', err.message);
  // => ReferenceError: discount is not defined
}

// ---- What linters catch BEFORE you ever run the file ---------------------
// A short, real checklist (these are actual ESLint rule names — worth
// knowing by name in a code review, even without running ESLint here):
//   • no-var             — flags any `var`, pushing toward block-scoped
//                           `let`/`const` so hoisting surprises can't occur.
//   • prefer-const        — flags a `let` that's never reassigned; fewer
//                           mutable bindings means fewer TDZ/scope traps to
//                           reason about in the first place.
//   • no-use-before-define — flags reading OR calling a name above its
//                           declaration in the source, independent of
//                           whether hoisting would technically allow it.
//   • block-scoped-var    — flags a `var` used outside the block it was
//                           written in, catching exactly the Level 4 bug
//                           statically, without needing the `false` branch
//                           to ever run in a test.
// The theme: every one of these rules is a STATIC stand-in for a dynamic
// fact this lesson just proved by hand — TDZ and block scoping enforce at
// runtime what these rules flag at review time.

// ── Behind the scenes ────────────────────────────────────────
// None of this is new engine behavior — it's the same creation-phase
// registration and TDZ from Levels 2/3/5, deliberately steered by style.
// `var`'s function-scoping and undefined-until-assigned default are what
// made the Level 4 bug possible; `const`/`let`'s block-scoping and TDZ are
// what make the equivalent code either impossible to write silently wrong,
// or impossible to run without an immediate, obvious error.
