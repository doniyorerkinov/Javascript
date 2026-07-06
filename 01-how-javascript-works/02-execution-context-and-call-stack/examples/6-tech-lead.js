// ─────────────────────────────────────────────────────────────
// Lesson 02 · Execution Context & Call Stack   |   Level 6 — Tech-Lead
// Concept:  Reading a real stack trace is a debugging skill, not noise to
//           scroll past — it's a literal, ordered map of how execution got
//           to the line that failed.
// Run:      node 01-how-javascript-works/02-execution-context-and-call-stack/examples/6-tech-lead.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

function getUserEmail(user) {
  return user.profile.email; // throws if `user.profile` is missing
}

function renderProfile(user) {
  return getUserEmail(user);
}

function handleRequest(payload) {
  return renderProfile(payload.user);
}

let caught;
try {
  handleRequest({ user: { name: 'Ada' } }); // no .profile on this user object
} catch (err) {
  caught = err;
}

console.log(caught.constructor.name);
// => TypeError
console.log(caught.message);
// => Cannot read properties of undefined (reading 'email')

const lines = caught.stack.split('\n');

console.log(lines[0].startsWith('TypeError'));
// => true

// A reviewer's first move on a trace like this: read frame 1, not the
// message, first — it tells you the EXACT function where the throw
// happened, before you even parse what went wrong.
console.log(lines[1].includes('getUserEmail'));
// => true
// Then walk downward — each line is "called by", so this is a literal path
// back through the request: getUserEmail was called by renderProfile, which
// was called by handleRequest.
console.log(lines[2].includes('renderProfile'));
// => true
console.log(lines[3].includes('handleRequest'));
// => true

// V8 caps how many frames it captures per Error via Error.stackTraceLimit
// (default 10). Deep call chains beyond that limit get truncated — worth
// knowing before you assume a trace is "the whole story" on a deeply
// nested codebase.
console.log(Error.stackTraceLimit);
// => 10

// ---- Reviewer heuristics for reading a stack trace fast -----------------
// 1. Read frame 1 before the message — it's the exact throw site, not a
//    guess. The message tells you WHAT went wrong; frame 1 tells you WHERE.
// 2. Read top-to-bottom as "called by", not "calls" — the trace is in
//    call-stack order (innermost/most-recent first), the reverse of how you'd
//    narrate the request out loud.
// 3. Find the first frame that's YOUR code, not a library's or the
//    runtime's internals — that's almost always the most useful line to
//    open first, even if it isn't frame 1.
// 4. If a trace looks unexpectedly short, check Error.stackTraceLimit
//    before assuming the bug is "somewhere above what you can see."

// ── Behind the scenes ────────────────────────────────────────
// `err.stack` is V8 rendering its own call-stack frames (as they existed at
// throw/construction time) into readable text — the same LIFO structure
// every earlier example in this lesson built by hand, just captured for
// you automatically the moment an Error is created.
