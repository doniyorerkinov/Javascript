# Authoring Conventions

This file is the **contract** every lesson follows so the course reads as one consistent voice. Read
it before adding or editing any content. (It also orients future Claude Code sessions.)

## Repo shape

```
<NN>-<topic-slug>/                  a big topic (numbered, kebab-case)
  README.md                         topic roadmap: lesson list, order, mental model
  <NN>-<lesson-slug>/               a small, focused lesson
    README.md                       the teaching
    examples/                       1-new-junior.js … 6-tech-lead.js
    challenges/                     optional
      README.md                     challenge prompts
      <NN>-<name>.js                starter
      solutions/<NN>-<name>.solution.js
```

Topics and lessons are **zero-padded and numbered** so new ones append without renaming.

## The level ladder

Examples are graded across the six levels defined in [LEVELS.md](LEVELS.md), one file per level:
`1-new-junior.js` → `6-tech-lead.js`. Each rung builds on the one below it. Skip a rung only when a
concept saturates early, and note the skip in the lesson README.

## Lesson `README.md` structure

1. **Hook** — one paragraph: why this matters / the question it answers.
2. **Mental model** — the core idea, with an **ASCII diagram** where it helps.
3. **What the engine actually does** — step-by-step, creation phase vs execution phase where relevant.
4. **Common misconceptions** — the wrong intuitions this lesson corrects.
5. **The ladder for this lesson** — one line per example file describing its focus.
6. **Run it** — the exact `node …` commands.
7. **What's next** — link to the next lesson.

## Example `.js` file — fixed template

```js
// ─────────────────────────────────────────────────────────────
// Lesson 03 · Hoisting & the TDZ   |   Level 3 — Middle
// Concept:  <one line — the single idea this file teaches>
// Run:      node 01-how-javascript-works/03-hoisting-and-tdz/examples/3-middle.js
// Predict the output BEFORE running — then check against the comments.
// ─────────────────────────────────────────────────────────────

<heavily commented code; every console.log annotated with // => expected>

// ── Behind the scenes ────────────────────────────────────────
// <2–5 lines: what the engine did — creation vs execution phase,
//  the call stack, the scope chain, the queue… whatever this file reveals>
```

## Hard rules

- **Everything runs clean.** `node <file>` must exit 0. Show intentional errors via `try/catch` with a
  `// => TypeError: …` note, or comment the offending line out. **Never ship an uncaught crash.**
- **Zero dependencies, no build step.** Default CommonJS (do **not** add `"type":"module"`) so any file
  is copy-paste runnable.
- **Every `console.log` carries an expected-output comment** (`// => …`).
- **Comments explain the *mechanism*, not the syntax.** Assume the reader knows `if`/`for`; teach what
  the engine is doing.
- **Windows-friendly.** No shell-specific tricks inside example files; paths in comments use forward
  slashes.
- **Teach the model, not trivia.** Prefer the *why* (execution context, scope chain, microtask queue)
  over quirky one-liners.

## Adding a new topic

1. Create `<NN>-<topic-slug>/README.md` with the roadmap.
2. Add lessons following the structure above.
3. Register the topic in the root [README.md](README.md) topic table.
