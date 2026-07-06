# JavaScript, Behind the Scenes

A hands-on course for understanding **how JavaScript actually works under the hood** — not just
what to type, but what the engine does when it runs your code. Every idea is taught through small,
runnable programs that grow in sophistication across six seniority levels, from *new junior* all the
way to *tech-lead*.

> The goal isn't to memorize syntax. It's to build an accurate **mental model** of the engine so you
> can predict what any piece of code will do before you run it.

---

## How this repo is organized

```
Javascript/                     ← this repo (the main git source)
├── README.md                   you are here
├── LEVELS.md                   the 6-level seniority ladder (shared vocabulary)
├── CLAUDE.md                   authoring conventions (read before adding content)
│
├── 01-how-javascript-works/    ← a BIG TOPIC (the execution model)
│   ├── README.md               the topic roadmap
│   ├── 01-engine-and-runtime/  ← a LESSON (small & focused)
│   │   ├── README.md           the teaching
│   │   ├── examples/           1-new-junior.js … 6-tech-lead.js
│   │   └── challenges/         practice + solutions/
│   └── …
│
└── (future topics slot in here as 02-…, 03-…)
```

- **Topic** = a big folder, numbered so new topics append cleanly (`02-`, `03-`, …).
- **Lesson** = a small, self-contained folder inside a topic. Read its `README.md`, then run the
  examples in order.
- **Example** = one runnable `.js` file per seniority level (see [LEVELS.md](LEVELS.md)).
- **Challenge** = optional practice with a `solutions/` folder to check yourself.

---

## How to use it

1. Open a topic's `README.md` for the roadmap.
2. Work a lesson top to bottom: read the lesson README, then run each example.
3. **Predict the output before running.** Every `console.log` has a `// =>` comment with the expected
   result — but look away and guess first. The gap between your guess and reality is the lesson.
4. Do the challenges without peeking at `solutions/`.

Everything runs on plain Node — **no dependencies, no build step**:

```bash
node 01-how-javascript-works/01-engine-and-runtime/examples/1-new-junior.js
```

Requires Node 18+ (developed on Node 24).

---

## Topics

| # | Topic | Status |
|---|-------|--------|
| 01 | [How JavaScript Works Behind the Scenes](01-how-javascript-works/) — the execution model: engine, call stack, hoisting, scope, closures, `this`, prototypes, the event loop, async, and memory. | 🟢 In progress (5 core lessons live) |
| 02+ | *Future topics* (async patterns, the DOM & rendering, modules, Node internals, …) | ⚪ Planned |

---

## Contributing more content

New content follows a fixed style so the whole course reads as one voice. Before adding a lesson or a
topic, read **[CLAUDE.md](CLAUDE.md)** (conventions) and **[LEVELS.md](LEVELS.md)** (the level ladder).
