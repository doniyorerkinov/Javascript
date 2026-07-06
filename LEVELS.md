# The Seniority Ladder

Every concept in this course is taught as a **rising staircase**. The same idea is shown six times,
each rung adding precision, edge cases, and depth. This mirrors how understanding actually grows on a
real engineering team.

Example files map 1:1 to these levels: `1-new-junior.js`, `2-experienced-junior.js`, … `6-tech-lead.js`.

> Not every lesson needs all six rungs — simple concepts saturate around Level 4. When a lesson skips
> a rung, its README says so.

---

## The six levels

| # | Level | Mindset | What the example emphasizes |
|---|-------|---------|-----------------------------|
| 1 | **New Junior** | *"What happens when this runs?"* | The plain behavior. Minimal jargon. One clear idea. Predict the output. |
| 2 | **Experienced Junior** | *"I can name the mechanism."* | Correct terminology; the *right words* for what Level 1 just saw. |
| 3 | **Middle** | *"I know where it breaks."* | Edge cases and gotchas — where naive intuition gives the wrong answer. |
| 4 | **Mid-Senior** | *"I've hit this in real code."* | Real-world pitfalls, performance awareness, and spec nuance that bites in production. |
| 5 | **Senior** | *"I know why the engine does that."* | Engine/spec internals, trade-offs, and subtle bugs that require the true model. |
| 6 | **Tech-Lead** | *"I can teach and review this."* | The teaching lens: patterns vs anti-patterns, code-review heuristics, interview-depth. |

---

## Difficulty buckets

The user asked for **simple → medium → complex** code. The six levels roll up into those three buckets:

```
Simple   →  Level 1  ·  Level 2      (new junior, experienced junior)
Medium   →  Level 3  ·  Level 4      (middle, mid-senior)
Complex  →  Level 5  ·  Level 6      (senior, tech-lead)
```

So "give me the medium version" = read the Level 3 and Level 4 examples.

---

## How to climb

- **Don't skip rungs.** Level 5 assumes you internalized Levels 1–4. The depth only lands once the
  basics are automatic.
- **Re-read down, not just up.** After Level 6, the Level 1 example should feel *obvious* — that's the
  signal the model has clicked.
- **Predict, then run.** Your wrong prediction is where the real learning is.
